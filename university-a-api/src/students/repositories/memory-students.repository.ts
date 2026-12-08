import { Injectable } from '@nestjs/common';

import { Student } from '../student.interface';
import { STUDENTS } from '../data/students.data';
import { StudentsRepository } from './student.repository.interface';

@Injectable()
export class MemoryStudentRepository
    implements StudentsRepository {

    private readonly students: Student[] = STUDENTS;

    // MÉTODOS BÁSICOS

    async findAll(): Promise<Student[]> {
        return [...this.students].sort((a, b) => a.id - b.id);
    }

    async findById(id: number): Promise<Student | null> {
        return this.students.find(
            student => student.id === id,
        ) ?? null;
    }

    async findByDocument(documento: string): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.documento === documento,
        );
    }

    async findByEnrollment(matricula: string): Promise<Student | null> {
        return this.students.find(
            student => student.matricula === matricula,
        ) ?? null;
    }

    async findActive(): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.estado === 'ACTIVO',
        );
    }

    // CONSULTAS ACADÉMICAS

    // TAREA 1: Buscar estudiantes por semestre
    async findBySemester(semestre: number): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.semestre === semestre,
        );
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
        const students = await this.findAll();

        return students.filter(
            student => student.estado === 'GRADUADO',
        );
    }

    // TAREA 4: Consultar estudiantes por promedio
    async findByMinAverage(min: number): Promise<Student[]> {
        const students = await this.findAll();

        return students.filter(
            student => student.promedio >= min,
        );
    }

    private normalize(text: string): string {
        return text
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }
}