import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    Query,
    ParseIntPipe,
    ParseFloatPipe,
} from '@nestjs/common';

import { StudentsService } from './students.service';

import type { Student } from './student.interface';

import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { UpdateStudentStatusDto } from './dto/update-student-status.dto';

@Controller('students')
export class StudentsController {

    constructor(
        private readonly studentsService: StudentsService,
    ) {}

    // Listar todos los estudiantes
    @Get()
    findAll(): Promise<Student[]> {
        return this.studentsService.findAll();
    }

    // Registrar estudiante
    @Post()
    create(
        @Body() data: CreateStudentDto,
    ): Promise<Student> {
        return this.studentsService.create(data);
    }

    // Buscar por documento
    @Get('document/:documento')
    findByDocument(
        @Param('documento') documento: string,
    ): Promise<Student[]> {
        return this.studentsService.findByDocument(documento);
    }

    // Listar estudiantes activos
    @Get('active')
    findActive(): Promise<Student[]> {
        return this.studentsService.findActive();
    }

    // Validar matrícula
    @Get('validate/:matricula')
    validateEnrollment(
        @Param('matricula') matricula: string,
    ) {
        return this.studentsService.validateEnrollment(matricula);
    }

    // TAREA 1: Buscar estudiantes por semestre
    @Get('semester/:semestre')
    findBySemester(
        @Param('semestre', ParseIntPipe) semestre: number,
    ): Promise<Student[]> {
        return this.studentsService.findBySemester(semestre);
    }

    // TAREA 2: Buscar estudiantes por carrera
    @Get('career/:carrera')
    findByCareer(
        @Param('carrera') carrera: string,
    ): Promise<Student[]> {
        return this.studentsService.findByCareer(carrera);
    }

    // TAREA 3: Listar estudiantes graduados
    @Get('graduated')
    findGraduated(): Promise<Student[]> {
        return this.studentsService.findGraduated();
    }

    // TAREA 4: Consultar estudiantes por promedio
    @Get('by-average')
    findByMinAverage(
        @Query('min', ParseFloatPipe) min: number,
    ): Promise<Student[]> {
        return this.studentsService.findByMinAverage(min);
    }

    // TAREA 5: Generar estadística académica
    @Get('stats')
    getStatistics() {
        return this.studentsService.getStatistics();
    }

    // Buscar por nombre
    @Get('by-name')
    findByName(
        @Query('nombre') nombre: string,
    ): Promise<Student[]> {
        return this.studentsService.findByName(nombre);
    }

    // Buscar por apellido
    @Get('by-lastname')
    findByLastName(
        @Query('apellido') apellido: string,
    ): Promise<Student[]> {
        return this.studentsService.findByLastName(apellido);
    }

    // Buscar por nombre y apellido
    @Get('search')
    findByFullName(
        @Query('nombre') nombre: string,
        @Query('apellido') apellido: string,
    ): Promise<Student[]> {
        return this.studentsService.findByFullName(
            nombre,
            apellido,
        );
    }

    // NUEVO: Cambiar estado académico
    @Patch(':id/status')
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() data: UpdateStudentStatusDto,
    ): Promise<Student> {
        return this.studentsService.updateStatus(
            id,
            data.estado,
        );
    }

    // NUEVO: Actualizar datos del estudiante
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() data: UpdateStudentDto,
    ): Promise<Student> {
        return this.studentsService.update(id, data);
    }

    // NUEVO: Eliminar definitivamente
    @Delete(':id')
    delete(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.studentsService.delete(id);
    }

    // Buscar estudiante por ID
    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe) id: number,
    ): Promise<Student> {
        return this.studentsService.findOne(id);
    }
}