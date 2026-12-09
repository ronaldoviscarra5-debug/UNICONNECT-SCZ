import { Injectable } from '@nestjs/common';

import { Student } from '../student.interface';
import { STUDENTS } from '../data/students.data';
import { CreateStudentDto } from '../dto/create-student.dto';
import { UpdateStudentDto } from '../dto/update-student.dto';

import { StudentsRepository } from './student.repository.interface';

@Injectable()
export class MemoryStudentRepository
    implements StudentsRepository {

    private readonly students: Student[] =
        STUDENTS.map(student => ({ ...student }));

    private nextId =
        Math.max(0, ...this.students.map(student => student.id)) + 1;

    // Listar todos los estudiantes
    async findAll(): Promise<Student[]> {
        return [...this.students].sort((a, b) => a.id - b.id);
    }

    // Buscar por ID
    async findById(id: number): Promise<Student | null> {
        return this.students.find(
            student => student.id === id,
        ) ?? null;
    }

    // Buscar por documento
    async findByDocument(documento: string): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.documento === documento,
        );
    }

    // Buscar por matrícula
    async findByEnrollment(
        matricula: string,
    ): Promise<Student | null> {

        return this.students.find(
            student => student.matricula === matricula,
        ) ?? null;
    }

    // Listar estudiantes activos
    async findActive(): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.estado === 'ACTIVO',
        );
    }

    // TAREA 1: Buscar por semestre
    async findBySemester(semestre: number): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.semestre === semestre,
        );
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
        const students = await this.findAll();

        return students.filter(
            student => student.estado === 'GRADUADO',
        );
    }

    // TAREA 4: Buscar por promedio
    async findByMinAverage(min: number): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.promedio >= min,
        );
    }

    // Registrar estudiante
    async create(data: CreateStudentDto): Promise<Student> {

        const student: Student = {
            ...data,
            id: this.nextId++,
        };

        this.students.push(student);

        return student;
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

        const index = this.students.findIndex(
            student => student.id === id,
        );

        if (index === -1) {
            return null;
        }

        const changes = Object.fromEntries(
            Object.entries(data).filter(
                ([, value]) => value !== undefined,
            ),
        );

        const updatedStudent: Student = {
            ...this.students[index],
            ...changes,
            id,
        };

        this.students[index] = updatedStudent;

        return updatedStudent;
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

        const index = this.students.findIndex(
            student => student.id === id,
        );

        if (index === -1) {
            return false;
        }

        this.students.splice(index, 1);

        return true;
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