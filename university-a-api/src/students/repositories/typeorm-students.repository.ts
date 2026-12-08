import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual } from 'typeorm';

import { StudentEntity } from '../students.entity';
import { Student } from '../student.interface';
import { StudentsRepository } from './student.repository.interface';

@Injectable()
export class TypeOrmStudentRepository
    implements StudentsRepository {

    constructor(
        @InjectRepository(StudentEntity)
        private readonly repository: Repository<StudentEntity>,
    ) {}

    // MÉTODOS BÁSICOS

    async findAll(): Promise<Student[]> {
        return this.repository.find({
            order: { id: 'ASC' },
        });
    }

    async findById(id: number): Promise<Student | null> {
        return this.repository.findOneBy({ id });
    }

    async findByDocument(documento: string): Promise<Student[]> {
        return this.repository.find({
            where: { documento },
            order: { id: 'ASC' },
        });
    }

    async findByEnrollment(matricula: string): Promise<Student | null> {
        return this.repository.findOneBy({ matricula });
    }

    async findActive(): Promise<Student[]> {
        return this.repository.find({
            where: { estado: 'ACTIVO' },
            order: { id: 'ASC' },
        });
    }

    // CONSULTAS ACADÉMICAS

    // TAREA 1: Buscar estudiantes por semestre
    async findBySemester(semestre: number): Promise<Student[]> {
        return this.repository.find({
            where: { semestre },
            order: { id: 'ASC' },
        });
    }

    // TAREA 2: Buscar estudiantes por carrera
    async findByCareer(carrera: string): Promise<Student[]> {
        const term = this.normalize(carrera);
        const students = await this.findAll();

        return students.filter(
            student => this.normalize(student.carrera).includes(term),
        );
    }

    // TAREA 3: Listar estudiantes graduados
    async findGraduated(): Promise<Student[]> {
        return this.repository.find({
            where: { estado: 'GRADUADO' },
            order: { id: 'ASC' },
        });
    }

    // TAREA 4: Consultar estudiantes por promedio
    async findByMinAverage(min: number): Promise<Student[]> {
        return this.repository.find({
            where: {
                promedio: MoreThanOrEqual(min),
            },
            order: { id: 'ASC' },
        });
    }

    // Normalizar texto para búsquedas
    private normalize(text: string): string {
        return text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }
}