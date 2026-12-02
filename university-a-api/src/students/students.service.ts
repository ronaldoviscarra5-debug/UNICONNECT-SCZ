import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { STUDENTS } from './data/students.data';
import type { Student } from './student.interface';

@Injectable()
export class StudentsService {
  findAll(): Student[] {
    return STUDENTS;
  }

  findOne(id: number): Student {
    const student = STUDENTS.find((s) => s.id === id);
    if (!student) {
      throw new NotFoundException(`Estudiante ${id} no encontrado`);
    }
    return student;
  }

  // 1. Buscar estudiantes por semestre
  findBySemester(semestre: number): Student[] {
    if (semestre < 1 || semestre > 10) {
      throw new BadRequestException('El semestre debe estar entre 1 y 10');
    }
    const result = STUDENTS.filter((s) => s.semestre === semestre);
    if (result.length === 0) {
      throw new NotFoundException(
        `No hay estudiantes en el semestre ${semestre}`,
      );
    }
    return result;
  }

  // 2. Buscar estudiantes por carrera
  findByCareer(carrera: string): Student[] {
    const term = this.normalize(carrera);
    if (term.length < 3) {
      throw new BadRequestException(
        'La carrera debe tener al menos 3 caracteres',
      );
    }
    const result = STUDENTS.filter((s) =>
      this.normalize(s.carrera).includes(term),
    );
    if (result.length === 0) {
      throw new NotFoundException(
        `No hay estudiantes en la carrera "${carrera}"`,
      );
    }
    return result;
  }

  // 3. Listar estudiantes graduados
  findGraduated(): Student[] {
    return STUDENTS.filter((s) => s.estado === 'GRADUADO');
  }

  // 4. Estudiantes con promedio igual o superior al solicitado
  findByMinAverage(min: number): Student[] {
    if (min < 0 || min > 100) {
      throw new BadRequestException('El promedio debe estar entre 0 y 100');
    }
    const result = STUDENTS.filter((s) => s.promedio >= min);
    if (result.length === 0) {
      throw new NotFoundException(
        `No hay estudiantes con promedio igual o superior a ${min}`,
      );
    }
    return result;
  }

  // 5. Estadística académica
  getStatistics() {
    const total = STUDENTS.length;
    const sumaPromedios = STUDENTS.reduce((acc, s) => acc + s.promedio, 0);
    const mejor = STUDENTS.reduce((a, b) => (b.promedio > a.promedio ? b : a));
    const peor = STUDENTS.reduce((a, b) => (b.promedio < a.promedio ? b : a));

    const porCarrera: Record<string, number> = {};
    for (const s of STUDENTS) {
      porCarrera[s.carrera] = (porCarrera[s.carrera] ?? 0) + 1;
    }

    return {
      totalEstudiantes: total,
      activos: STUDENTS.filter((s) => s.estado === 'ACTIVO').length,
      graduados: STUDENTS.filter((s) => s.estado === 'GRADUADO').length,
      retirados: STUDENTS.filter((s) => s.estado === 'RETIRADO').length,
      promedioGeneral: Number((sumaPromedios / total).toFixed(2)),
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

  private normalize(text: string): string {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }
}