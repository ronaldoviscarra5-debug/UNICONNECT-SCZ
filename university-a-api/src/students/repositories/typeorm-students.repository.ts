import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual } from 'typeorm';

import { StudentEntity } from '../students.entity';
import { Student } from '../student.interface';
import { CreateStudentDto } from '../dto/create-student.dto';
import { UpdateStudentDto } from '../dto/update-student.dto';

import { StudentsRepository } from './student.repository.interface';

@Injectable()
export class TypeOrmStudentRepository
    implements StudentsRepository {

    constructor(
        @InjectRepository(StudentEntity)
        private readonly repository: Repository<StudentEntity>,
    ) {}

    // Listar todos los estudiantes
    async findAll(): Promise<Student[]> {
        return this.repository.find({
            order: { id: 'ASC' },
        });
    }

    // Buscar por ID
    async findById(id: number): Promise<Student | null> {
        return this.repository.findOneBy({ id });
    }

    // Buscar por documento
    async findByDocument(documento: string): Promise<Student[]> {
        return this.repository.find({
            where: { documento },
            order: { id: 'ASC' },
        });
    }

    // Buscar por matrícula
    async findByEnrollment(
        matricula: string,
    ): Promise<Student | null> {
        return this.repository.findOneBy({ matricula });
    }

    // Listar estudiantes activos
    async findActive(): Promise<Student[]> {
        return this.repository.find({
            where: { estado: 'ACTIVO' },
            order: { id: 'ASC' },
        });
    }

    // TAREA 1: Buscar por semestre
    async findBySemester(semestre: number): Promise<Student[]> {
        return this.repository.find({
            where: { semestre },
            order: { id: 'ASC' },
        });
    }

    // TAREA 2: Buscar por carrera
    async findByCareer(carrera: string): Promise<Student[]> {
        const term = this.normalize(carrera);
        const students = await this.findAll();

        return students.filter(
            student =>
                this.normalize(student.carrera).includes(term),
        );
    }

    // TAREA 3: Listar estudiantes graduados
    async findGraduated(): Promise<Student[]> {
        return this.repository.find({
            where: { estado: 'GRADUADO' },
            order: { id: 'ASC' },
        });
    }

    // TAREA 4: Buscar por promedio
    async findByMinAverage(min: number): Promise<Student[]> {
        return this.repository.find({
            where: {
                promedio: MoreThanOrEqual(min),
            },
            order: { id: 'ASC' },
        });
    }

    // Registrar estudiante
    async create(data: CreateStudentDto): Promise<Student> {
        const student = this.repository.create(data);

        return this.repository.save(student);
    }

    // Buscar por nombre
    async findByName(nombre: string): Promise<Student[]> {
        const term = this.normalize(nombre);
        const students = await this.findAll();

        return students.filter(
            student =>
                this.normalize(student.nombres).includes(term),
        );
    }

    // Buscar por apellido
    async findByLastName(apellido: string): Promise<Student[]> {
        const term = this.normalize(apellido);
        const students = await this.findAll();

        return students.filter(
            student =>
                this.normalize(student.apellidos).includes(term),
        );
    }

    // Buscar por nombre y apellido
    async findByFullName(
        nombre: string,
        apellido: string,
    ): Promise<Student[]> {

        const name = this.normalize(nombre);
        const lastName = this.normalize(apellido);

        const students = await this.findAll();

        return students.filter(
            student =>
                this.normalize(student.nombres).includes(name) &&
                this.normalize(student.apellidos).includes(lastName),
        );
    }

    // NUEVO: Actualizar datos del estudiante
    async update(
        id: number,
        data: UpdateStudentDto,
    ): Promise<Student | null> {

        const result = await this.repository.update(id, data);

        if (!result.affected) {
            return null;
        }

        return this.findById(id);
    }

    // NUEVO: Cambiar estado académico
    async updateStatus(
        id: number,
        estado: Student['estado'],
    ): Promise<Student | null> {

        return this.update(id, { estado });
    }

    // NUEVO: Eliminar definitivamente
    async delete(id: number): Promise<boolean> {

        const result = await this.repository.delete(id);

        return (result.affected ?? 0) > 0;
    }

    // Normalizar textos para las búsquedas
    private normalize(text: string): string {
        return text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }
}