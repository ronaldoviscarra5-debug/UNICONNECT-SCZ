
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual } from 'typeorm';
import { StudentEntity } from './students.entity';
import type { Student } from './student.interface';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(StudentEntity)
    private readonly studentsRepository: Repository<StudentEntity>,
  ) {}

  // Listar todos los estudiantes
  async findAll(): Promise<Student[]> {
    return this.studentsRepository.find({
      order: { id: 'ASC' },
    });
  }

  // Buscar estudiante por ID
  async findOne(id: number): Promise<Student> {
    const student = await this.studentsRepository.findOneBy({ id });

    if (!student) {
      throw new NotFoundException(`Estudiante ${id} no encontrado`);
    }

    return student;
  }

  // Buscar estudiantes por documento
  async findByDocument(documento: string): Promise<Student[]> {
    return this.studentsRepository.find({
      where: { documento },
      order: { id: 'ASC' },
    });
  }

  // Listar estudiantes activos
  async findActive(): Promise<Student[]> {
    return this.studentsRepository.find({
      where: { estado: 'ACTIVO' },
      order: { id: 'ASC' },
    });
  }

  // Validar el estado de una matrícula
  async validateEnrollment(matricula: string) {
    const student = await this.studentsRepository.findOneBy({
      matricula,
    });

    if (!student) {
      throw new NotFoundException('Matricula no encontrada');
    }

    return {
      matricula: student.matricula,
      estado: student.estado,
      valido: student.estado === 'ACTIVO',
    };
  }

  // TAREA 1. Buscar estudiantes por semestre
  async findBySemester(semestre: number): Promise<Student[]> {
    if (!Number.isInteger(semestre) || semestre < 1 || semestre > 10) {
      throw new BadRequestException('El semestre debe estar entre 1 y 10');
    }

    const result = await this.studentsRepository.find({
      where: { semestre },
      order: { id: 'ASC' },
    });

    if (result.length === 0) {
      throw new NotFoundException(
        `No hay estudiantes en el semestre ${semestre}`,
      );
    }

    return result;
  }

  // TAREA 2. Buscar estudiantes por carrera
  async findByCareer(carrera: string): Promise<Student[]> {
    const term = this.normalize(carrera);

    if (term.length < 3) {
      throw new BadRequestException(
        'La carrera debe tener al menos 3 caracteres',
      );
    }

    const students = await this.findAll();

    const result = students.filter((s) =>
      this.normalize(s.carrera).includes(term),
    );

    if (result.length === 0) {
      throw new NotFoundException(
        `No hay estudiantes en la carrera "${carrera}"`,
      );
    }

    return result;
  }

  // TAREA 3. Listar estudiantes graduados
  async findGraduated(): Promise<Student[]> {
    return this.studentsRepository.find({
      where: { estado: 'GRADUADO' },
      order: { id: 'ASC' },
    });
  }

  // TAREA 4. Consultar estudiantes con promedio igual
  // o superior al solicitado
  async findByMinAverage(min: number): Promise<Student[]> {
    if (!Number.isFinite(min) || min < 0 || min > 100) {
      throw new BadRequestException(
        'El promedio debe estar entre 0 y 100',
      );
    }

    const result = await this.studentsRepository.find({
      where: { promedio: MoreThanOrEqual(min) },
      order: { id: 'ASC' },
    });

    if (result.length === 0) {
      throw new NotFoundException(
        `No hay estudiantes con promedio igual o superior a ${min}`,
      );
    }

    return result;
  }

  // TAREA 5. Generar estadística académica
  async getStatistics() {
    const students = await this.findAll();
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
      (acc, s) => acc + s.promedio,
      0,
    );

    const mejor = students.reduce(
      (a, b) => (b.promedio > a.promedio ? b : a),
    );

    const peor = students.reduce(
      (a, b) => (b.promedio < a.promedio ? b : a),
    );

    const porCarrera: Record<string, number> = {};

    for (const s of students) {
      porCarrera[s.carrera] = (porCarrera[s.carrera] ?? 0) + 1;
    }

    return {
      totalEstudiantes: total,
      activos: students.filter((s) => s.estado === 'ACTIVO').length,
      graduados: students.filter((s) => s.estado === 'GRADUADO').length,
      retirados: students.filter((s) => s.estado === 'RETIRADO').length,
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

  // Normalizar texto para facilitar la búsqueda por carrera
  private normalize(text: string): string {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }
}
