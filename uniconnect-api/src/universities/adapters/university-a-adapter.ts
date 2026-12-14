import { Injectable } from '@nestjs/common';
import { AcademicRecord } from '../interfaces/academic-record.interface';
import { UniversityProvider } from '../interfaces/university-provider.interface';

@Injectable()
export class UniversityAAdapter implements UniversityProvider {

    async getStudents(): Promise<AcademicRecord[]> {

        const response = await fetch(
            'http://127.0.0.1:3001/api/students'
        );

        if (!response.ok) {
            throw new Error('Error al consultar Universidad A');
        }

        const students = (await response.json()) as {
            matricula: string;
            documento: string;
            nombres: string;
            apellidos: string;
            carrera: string;
            semestre: number;
            promedio: number;
            estado: string;
        }[];

        return students.map(student => ({
            universityId: 'A',
            enrolment: student.matricula,
            document: student.documento,
            fullname: `${student.nombres} ${student.apellidos}`,
            program: student.carrera,
            semester: student.semestre,
            AcademicYear: null,
            average: Number(student.promedio),
            status:
                student.estado === 'ACTIVO'
                    ? 'ACTIVE'
                    : student.estado === 'GRADUADO'
                        ? 'GRADUATED'
                        : 'INACTIVE',
        }));
    }
}