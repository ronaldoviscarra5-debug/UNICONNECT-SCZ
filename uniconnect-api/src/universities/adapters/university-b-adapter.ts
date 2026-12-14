import { Injectable } from '@nestjs/common';
import { AcademicRecord } from '../interfaces/academic-record.interface';
import { UniversityProvider } from '../interfaces/university-provider.interface';

@Injectable()
export class UniversityBAdapter implements UniversityProvider {

    async getStudents(): Promise<AcademicRecord[]> {

        const response = await fetch(
            'http://127.0.0.1:3002/students'
        );

        if (!response.ok) {
            throw new Error('Error al consultar Universidad B');
        }

        const students = (await response.json()) as {
            student_code: string;
            identity_number: string;
            first_name: string;
            last_name: string;
            program: string;
            academic_level: number;
            gpa: number | string;
            academic_status: number | string;
        }[];

        return students.map(student => ({
            universityId: 'B',
            enrolment: student.student_code,
            document: student.identity_number,
            fullname: `${student.first_name} ${student.last_name}`,
            program: student.program,
            semester: Number(student.academic_level),
            AcademicYear: null,
            average: Number(student.gpa) * 5,
            status:
                Number(student.academic_status) === 1
                    ? 'ACTIVE'
                    : Number(student.academic_status) === 2
                        ? 'GRADUATED'
                        : 'INACTIVE',
        }));
    }
}