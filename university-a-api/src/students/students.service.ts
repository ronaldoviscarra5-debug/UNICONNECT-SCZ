import {
    Injectable,
    Inject,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';

import type { Student } from './student.interface';

import {
    STUDENTS_REPOSITORY,
} from './repositories/student.repository.interface';

import type {
    StudentsRepository,
} from './repositories/student.repository.interface';

@Injectable()
export class StudentsService {

    constructor(
        @Inject(STUDENTS_REPOSITORY)
        private readonly repository: StudentsRepository,
    ) {}

    // MÉTODOS BÁSICOS

    async findAll(): Promise<Student[]> {
        return this.repository.findAll();
    }

    async findOne(id: number): Promise<Student> {
        const student = await this.repository.findById(id);

        if (!student) {
            throw new NotFoundException(
                `Estudiante ${id} no encontrado`,
            );
        }

        return student;
    }

    async findByDocument(documento: string): Promise<Student[]> {
        return this.repository.findByDocument(documento);
    }

    async findActive(): Promise<Student[]> {
        return this.repository.findActive();
    }

    async validateEnrollment(matricula: string) {
        const student = await this.repository.findByEnrollment(matricula);

        if (!student) {
            throw new NotFoundException('Matricula no encontrada');
        }

        return {
            matricula: student.matricula,
            estado: student.estado,
            valido: student.estado === 'ACTIVO',
        };
    }

    // TAREA 1: Buscar estudiantes por semestre

    async findBySemester(semestre: number): Promise<Student[]> {

        if (!Number.isInteger(semestre) || semestre < 1 || semestre > 10) {
            throw new BadRequestException(
                'El semestre debe estar entre 1 y 10',
            );
        }

        const result = await this.repository.findBySemester(semestre);

        if (!result.length) {
            throw new NotFoundException(
                `No hay estudiantes en el semestre ${semestre}`,
            );
        }

        return result;
    }

    // TAREA 2: Buscar estudiantes por carrera

    async findByCareer(carrera: string): Promise<Student[]> {

        const term = carrera
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();

        if (term.length < 3) {
            throw new BadRequestException(
                'La carrera debe tener al menos 3 caracteres',
            );
        }

        const result = await this.repository.findByCareer(carrera);

        if (!result.length) {
            throw new NotFoundException(
                `No hay estudiantes en la carrera "${carrera}"`,
            );
        }

        return result;
    }

    // TAREA 3: Listar estudiantes graduados

    async findGraduated(): Promise<Student[]> {
        return this.repository.findGraduated();
    }

    // TAREA 4: Consultar estudiantes por promedio

    async findByMinAverage(min: number): Promise<Student[]> {

        if (!Number.isFinite(min) || min < 0 || min > 100) {
            throw new BadRequestException(
                'El promedio debe estar entre 0 y 100',
            );
        }

        const result = await this.repository.findByMinAverage(min);

        if (!result.length) {
            throw new NotFoundException(
                `No hay estudiantes con promedio igual o superior a ${min}`,
            );
        }

        return result;
    }

    // TAREA 5: Generar estadística académica

    async getStatistics() {

        const students = await this.repository.findAll();
        const total = students.length;

        if (total === 0) {
            return {
                totalEstudiantes: 0,
                activos: 0,
                graduados: 0,
                retirados: 0,
                promedioGeneral: 0,
                mejorPromedio: null,
                menorPromedio: null,
                estudiantesPorCarrera: {},
            };
        }

        const sumaPromedios = students.reduce(
            (acc, student) => acc + student.promedio,
            0,
        );

        const mejor = students.reduce(
            (a, b) => b.promedio > a.promedio ? b : a,
        );

        const peor = students.reduce(
            (a, b) => b.promedio < a.promedio ? b : a,
        );

        const porCarrera: Record<string, number> = {};

        for (const student of students) {
            porCarrera[student.carrera] =
                (porCarrera[student.carrera] ?? 0) + 1;
        }

        return {
            totalEstudiantes: total,

            activos: students.filter(
                s => s.estado === 'ACTIVO',
            ).length,

            graduados: students.filter(
                s => s.estado === 'GRADUADO',
            ).length,

            retirados: students.filter(
                s => s.estado === 'RETIRADO',
            ).length,

            promedioGeneral: Number(
                (sumaPromedios / total).toFixed(2),
            ),

            mejorPromedio: {
                nombre: `${mejor.nombres} ${mejor.apellidos}`,
                promedio: mejor.promedio,
            },

            menorPromedio: {
                nombre: `${peor.nombres} ${peor.apellidos}`,
                promedio: peor.promedio,
            },

            estudiantesPorCarrera: porCarrera,
        };
    }
}