import { Student } from '../student.interface';

export const STUDENTS_REPOSITORY = Symbol('STUDENT_REPOSITORY');

export interface StudentsRepository {

    // Métodos básicos

    findAll(): Promise<Student[]>;

    findById(id: number): Promise<Student | null>;

    findByDocument(documento: string): Promise<Student[]>;

    findByEnrollment(matricula: string): Promise<Student | null>;

    findActive(): Promise<Student[]>;

    // Consultas académicas

    findBySemester(semestre: number): Promise<Student[]>;

    findByCareer(carrera: string): Promise<Student[]>;

    findGraduated(): Promise<Student[]>;

    findByMinAverage(min: number): Promise<Student[]>;
}