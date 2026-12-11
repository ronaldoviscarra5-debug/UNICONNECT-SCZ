import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';

import {
    InternshipApplication,
    InternshipStatus,
} from '../internship-application.entity';

import { CreateInternshipDto } from '../dto/create-internship.dto';
import { InternshipsRepository } from './internship.repository.interface';

@Injectable()
export class TypeOrmInternshipRepository
    implements InternshipsRepository {

    constructor(
        @InjectRepository(InternshipApplication)
        private readonly repository:
            Repository<InternshipApplication>,
    ) {}

    async create(
        data: CreateInternshipDto,
    ): Promise<InternshipApplication> {

        const application = this.repository.create({
            ...data,
            estado: InternshipStatus.PENDIENTE,
        });

        return this.repository.save(application);
    }

    async findExisting(
        matricula: string,
    ): Promise<InternshipApplication | null> {

        return this.repository.findOne({
            where: {
                matricula,
                estado: In([
                    InternshipStatus.PENDIENTE,
                    InternshipStatus.APROBADA,
                ]),
            },
        });
    }

    async findAll(): Promise<InternshipApplication[]> {
        return this.repository.find({
            order: { id: 'ASC' },
        });
    }

    async findById(
        id: number,
    ): Promise<InternshipApplication | null> {

        return this.repository.findOne({
            where: { id },
        });
    }

    async findByStudent(
        matricula: string,
    ): Promise<InternshipApplication[]> {

        return this.repository.find({
            where: { matricula },
            order: { id: 'ASC' },
        });
    }

    async updateStatus(
        id: number,
        estado: InternshipStatus,
    ): Promise<InternshipApplication | null> {

        const result = await this.repository.update(
            {
                id,
                estado: InternshipStatus.PENDIENTE,
            },
            { estado },
        );

        if (!result.affected) {
            return null;
        }

        return this.findById(id);
    }
}