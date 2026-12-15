import { Injectable } from '@nestjs/common';
import { AcademicRecord } from '../interfaces/academic-record.interface';
import { UniversityProvider } from '../interfaces/university-provider.interface';

@Injectable()
export class UniversityCAdapter implements UniversityProvider {

    async getStudents(): Promise<AcademicRecord[]> {

        const response = await fetch(
            'http://127.0.0.1:3003/students'
        );

        if (!response.ok) {
            throw new Error('Error al consultar Universidad C');
        }

        const students = (await response.json()) as {
            registration_code: string;
            national_id: string;
            full_name: string;
            degree: string;
            year_of_study: number;
            grade: number;
            condition: 'ENROLLED' | 'COMPLETED' | 'WITHDRAWN';
        }[];

        return students.map(student => ({
            universityId: 'C',
            enrolment: student.registration_code,
            document: student.national_id,
            fullname: student.full_name,
            program: student.degree,
            semester: null,
            AcademicYear: Number(student.year_of_study),
            average: Number(student.grade) * 10,
            status:
                student.condition === 'ENROLLED'
                    ? 'ACTIVE'
                    : student.condition === 'COMPLETED'
                        ? 'GRADUATED'
                        : 'INACTIVE',
        }));
    }
}
