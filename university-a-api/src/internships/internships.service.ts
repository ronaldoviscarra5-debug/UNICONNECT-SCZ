import {
    Injectable,
    Inject,
    NotFoundException,
    BadRequestException,
    ConflictException,
} from '@nestjs/common';

import { StudentsService } from '../students/students.service';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { UpdateInternshipStatusDto } from './dto/update-internship-status.dto';
import { InternshipStatus } from './internship-application.entity';

import {
    INTERNSHIPS_REPOSITORY,
} from './repositories/internship.repository.interface';

import type {
    InternshipsRepository,
} from './repositories/internship.repository.interface';

@Injectable()
export class InternshipsService {

    constructor(
        @Inject(INTERNSHIPS_REPOSITORY)
        private readonly repository: InternshipsRepository,

        private readonly studentsService: StudentsService,
    ) {}

    async create(data: CreateInternshipDto) {

        const students = await this.studentsService.findAll();

        const student = students.find(
            s => s.matricula === data.matricula,
        );

        if (!student) {
            throw new NotFoundException(
                'Matricula no encontrada',
            );
        }

        if (student.estado !== 'ACTIVO') {
            throw new BadRequestException(
                'El estudiante debe estar ACTIVO',
            );
        }

        if (student.semestre < 5) {
            throw new BadRequestException(
                'El estudiante debe cursar al menos quinto semestre',
            );
        }

        if (student.promedio < 80) {
            throw new BadRequestException(
                'El promedio debe ser igual o superior a 80',
            );
        }

        if (
            !Number.isInteger(data.horas) ||
            data.horas < 120 ||
            data.horas > 480
        ) {
            throw new BadRequestException(
                'Las horas deben estar entre 120 y 480',
            );
        }

        if (!data.empresa.trim() || !data.area.trim()) {
            throw new BadRequestException(
                'La empresa y el area son obligatorias',
            );
        }

        const existing =
            await this.repository.findExisting(data.matricula);

        if (existing) {
            throw new ConflictException(
                'El estudiante ya tiene una solicitud pendiente o aprobada',
            );
        }

        return this.repository.create(data);
    }

    async findAll() {
        return this.repository.findAll();
    }

    async findById(id: number) {

        const application = await this.repository.findById(id);

        if (!application) {
            throw new NotFoundException(
                'Solicitud de pasantia no encontrada',
            );
        }

        return application;
    }

    async findByStudent(matricula: string) {
        return this.repository.findByStudent(matricula);
    }

    async updateStatus(
        id: number,
        data: UpdateInternshipStatusDto,
    ) {

        const application = await this.findById(id);

        if (application.estado !== InternshipStatus.PENDIENTE) {
            throw new ConflictException(
                'La solicitud ya tiene un estado definitivo',
            );
        }

        if (
            data.estado !== InternshipStatus.APROBADA &&
            data.estado !== InternshipStatus.RECHAZADA
        ) {
            throw new BadRequestException(
                'El estado debe ser APROBADA o RECHAZADA',
            );
        }

        const updated = await this.repository.updateStatus(
            id,
            data.estado,
        );

        if (!updated) {
            throw new ConflictException(
                'No se pudo actualizar el estado de la solicitud',
            );
        }

        return updated;
    }
}