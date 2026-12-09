import {
    Injectable,
    Inject,
    NotFoundException,
    BadRequestException,
    ConflictException,
} from '@nestjs/common';

import type { Student } from './student.interface';

import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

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

    // Listar todos los estudiantes
    async findAll(): Promise<Student[]> {
        return this.repository.findAll();
    }

    // Buscar estudiante por ID
    async findOne(id: number): Promise<Student> {

        const student = await this.repository.findById(id);

        if (!student) {
            throw new NotFoundException(
                `Estudiante ${id} no encontrado`,
            );
        }

        return student;
    }

    // Buscar por documento
    async findByDocument(documento: string): Promise<Student[]> {
        return this.repository.findByDocument(documento);
    }

    // Listar estudiantes activos
    async findActive(): Promise<Student[]> {
        return this.repository.findActive();
    }

    // Validar matrícula
    async validateEnrollment(matricula: string) {

        const student =
            await this.repository.findByEnrollment(matricula);

        if (!student) {
            throw new NotFoundException(
                'Matricula no encontrada',
            );
        }

        return {
            matricula: student.matricula,
            estado: student.estado,
            valido: student.estado === 'ACTIVO',
        };
    }

    // TAREA 1: Buscar estudiantes por semestre
    async findBySemester(semestre: number): Promise<Student[]> {

        if (
            !Number.isInteger(semestre) ||
            semestre < 1 ||
            semestre > 10
        ) {
            throw new BadRequestException(
                'El semestre debe estar entre 1 y 10',
            );
        }

        const students =
            await this.repository.findBySemester(semestre);

        if (!students.length) {
            throw new NotFoundException(
                `No hay estudiantes en el semestre ${semestre}`,
            );
        }

        return students;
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

        const students =
            await this.repository.findByCareer(carrera);

        if (!students.length) {
            throw new NotFoundException(
                `No hay estudiantes en la carrera "${carrera}"`,
            );
        }

        return students;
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

        const students =
            await this.repository.findByMinAverage(min);

        if (!students.length) {
            throw new NotFoundException(
                `No hay estudiantes con promedio igual o superior a ${min}`,
            );
        }

        return students;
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

    // Registrar estudiante
    async create(data: CreateStudentDto): Promise<Student> {

        const existingStudent =
            await this.repository.findByEnrollment(data.matricula);

        if (existingStudent) {
            throw new ConflictException(
                `La matrícula ${data.matricula} ya está registrada`,
            );
        }

        return this.repository.create(data);
    }

    // Buscar por nombre
    async findByName(nombre: string): Promise<Student[]> {

        const term = this.validateSearch(nombre, 'nombre');

        return this.repository.findByName(term);
    }

    // Buscar por apellido
    async findByLastName(apellido: string): Promise<Student[]> {

        const term = this.validateSearch(apellido, 'apellido');

        return this.repository.findByLastName(term);
    }

    // Buscar por nombre y apellido
    async findByFullName(
        nombre: string,
        apellido: string,
    ): Promise<Student[]> {

        const name = this.validateSearch(nombre, 'nombre');

        const lastName =
            this.validateSearch(apellido, 'apellido');

        return this.repository.findByFullName(name, lastName);
    }

    // NUEVO: Actualizar estudiante
    async update(
        id: number,
        data: UpdateStudentDto,
    ): Promise<Student> {

        const student = await this.findOne(id);

        const changes = Object.fromEntries(
            Object.entries(data).filter(
                ([, value]) => value !== undefined,
            ),
        );

        if (Object.keys(changes).length === 0) {
            throw new BadRequestException(
                'Debe proporcionar al menos un campo para actualizar',
            );
        }

        if (
            data.matricula !== undefined &&
            data.matricula !== student.matricula
        ) {
            const existingStudent =
                await this.repository.findByEnrollment(
                    data.matricula,
                );

            if (existingStudent && existingStudent.id !== id) {
                throw new ConflictException(
                    `La matrícula ${data.matricula} ya está registrada`,
                );
            }
        }

        const updatedStudent =
            await this.repository.update(id, changes);

        if (!updatedStudent) {
            throw new NotFoundException(
                `Estudiante ${id} no encontrado`,
            );
        }

        return updatedStudent;
    }

    // NUEVO: Cambiar estado académico
    async updateStatus(
        id: number,
        estado: Student['estado'],
    ): Promise<Student> {

        if (
            !['ACTIVO', 'GRADUADO', 'RETIRADO'].includes(estado)
        ) {
            throw new BadRequestException(
                'Estado académico no válido',
            );
        }

        const student =
            await this.repository.updateStatus(id, estado);

        if (!student) {
            throw new NotFoundException(
                `Estudiante ${id} no encontrado`,
            );
        }

        return student;
    }

    // NUEVO: Eliminar definitivamente
    async delete(id: number) {

        const deleted = await this.repository.delete(id);

        if (!deleted) {
            throw new NotFoundException(
                `Estudiante ${id} no encontrado`,
            );
        }

        return {
            mensaje: 'Estudiante eliminado correctamente',
            id,
        };
    }

    // Validar términos de búsqueda
    private validateSearch(
        value: string,
        field: string,
    ): string {

        if (
            typeof value !== 'string' ||
            value.trim().length < 2
        ) {
            throw new BadRequestException(
                `El ${field} debe tener al menos 2 caracteres`,
            );
        }

        return value.trim();
    }
}