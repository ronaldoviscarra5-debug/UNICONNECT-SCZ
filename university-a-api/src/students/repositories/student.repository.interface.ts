import { Student } from '../student.interface';
import { CreateStudentDto } from '../dto/create-student.dto';
import { UpdateStudentDto } from '../dto/update-student.dto';

export const STUDENTS_REPOSITORY = Symbol('STUDENT_REPOSITORY');

export interface StudentsRepository {

    // Consultas básicas
    findAll(): Promise<Student[]>;

    findById(id: number): Promise<Student | null>;

    findByDocument(documento: string): Promise<Student[]>;

    findByEnrollment(matricula: string): Promise<Student | null>;

    findActive(): Promise<Student[]>;

    // Tareas del docente
    findBySemester(semestre: number): Promise<Student[]>;

    findByCareer(carrera: string): Promise<Student[]>;

    findGraduated(): Promise<Student[]>;

    findByMinAverage(min: number): Promise<Student[]>;

    // Registro de estudiantes
    create(data: CreateStudentDto): Promise<Student>;

    // Búsquedas por nombre y apellido
    findByName(nombre: string): Promise<Student[]>;

    findByLastName(apellido: string): Promise<Student[]>;

    findByFullName(
        nombre: string,
        apellido: string,
    ): Promise<Student[]>;

    // NUEVO: Actualizar datos del estudiante
    update(
        id: number,
        data: UpdateStudentDto,
    ): Promise<Student | null>;

    // NUEVO: Cambiar estado académico
    updateStatus(
        id: number,
        estado: Student['estado'],
    ): Promise<Student | null>;

    // NUEVO: Eliminar definitivamente
    delete(id: number): Promise<boolean>;
}