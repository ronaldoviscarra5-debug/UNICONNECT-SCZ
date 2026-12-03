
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

  @Get()
  findAll(): Promise<Student[]> {
    return this.studentsService.findAll();
  }

  // Las rutas fijas van ANTES de ':id', si no Nest las confundiría con un id
  @Get('graduated')
  findGraduated(): Promise<Student[]> {
    return this.studentsService.findGraduated();
  }

  @Get('stats')
  getStatistics() {
    return this.studentsService.getStatistics();
  }

  @Get('by-average')
  findByMinAverage(
    @Query('min', ParseFloatPipe) min: number,
  ): Promise<Student[]> {
    return this.studentsService.findByMinAverage(min);
  }

  @Get('semester/:semestre')
  findBySemester(
    @Param('semestre', ParseIntPipe) semestre: number,
  ): Promise<Student[]> {
    return this.studentsService.findBySemester(semestre);
  }

  @Get('career/:carrera')
  findByCareer(
    @Param('carrera') carrera: string,
  ): Promise<Student[]> {
    return this.studentsService.findByCareer(carrera);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Student> {
    return this.studentsService.findOne(id);
  }
}
