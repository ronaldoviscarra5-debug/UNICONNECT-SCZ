
import {
  Controller,
  Get,
  Param,
  ParseFloatPipe,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import type { Student } from './student.interface';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  // Listar todos los estudiantes
  @Get()
  findAll(): Promise<Student[]> {
    return this.studentsService.findAll();
  }

  // Buscar estudiantes por documento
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
  validateEnrollment(@Param('matricula') matricula: string) {
    return this.studentsService.validateEnrollment(matricula);
  }

  // TAREA 1. Buscar estudiantes por semestre
  @Get('semester/:semestre')
  findBySemester(
    @Param('semestre', ParseIntPipe) semestre: number,
  ): Promise<Student[]> {
    return this.studentsService.findBySemester(semestre);
  }

  // TAREA 2. Buscar estudiantes por carrera
  @Get('career/:carrera')
  findByCareer(
    @Param('carrera') carrera: string,
  ): Promise<Student[]> {
    return this.studentsService.findByCareer(carrera);
  }

  // TAREA 3. Listar estudiantes graduados
  @Get('graduated')
  findGraduated(): Promise<Student[]> {
    return this.studentsService.findGraduated();
  }

  // TAREA 4. Consultar estudiantes por promedio
  @Get('by-average')
  findByMinAverage(
    @Query('min', ParseFloatPipe) min: number,
  ): Promise<Student[]> {
    return this.studentsService.findByMinAverage(min);
  }

  // TAREA 5. Generar estadística académica
  @Get('stats')
  getStatistics() {
    return this.studentsService.getStatistics();
  }

  // Buscar estudiante por ID
  // Esta ruta debe permanecer al final
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Student> {
    return this.studentsService.findOne(id);
  }
}
