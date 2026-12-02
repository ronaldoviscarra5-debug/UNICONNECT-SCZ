import { Controller, Get, NotFoundException, Param, ParseIntPipe } from '@nestjs/common';
import { STUDENTS } from './data/students.data';
import type { Student } from './student.interface';

@Controller('students')
export class StudentsController {
  @Get()
  findAll(): Student[] {
    return STUDENTS;
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Student {
    const student = STUDENTS.find((s) => s.id === id);
    if (!student) {
      throw new NotFoundException(`Estudiante ${id} no encontrado`);
    }
    return student;
  }
}