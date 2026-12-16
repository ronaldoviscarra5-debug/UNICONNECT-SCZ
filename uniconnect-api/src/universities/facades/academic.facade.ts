import { Injectable } from '@nestjs/common';
import { UniversitiesService } from '../universities.service';
import { AcademicRecord } from '../interfaces/academic-record.interface';

@Injectable()
export class AcademicFacade {
    constructor(
        private readonly universitiesService: UniversitiesService,
    ) {}

    async getAcademicOverview() {
        const students = await this.universitiesService.findAll();

        const totalStudents = students.length;

        const average = totalStudents > 0
            ? Number(
                (
                    students.reduce(
                        (sum, student) => sum + student.average,
                        0,
                    ) / totalStudents
                ).toFixed(2),
            )
            : 0;

        return {
            totalStudents,
            activeStudents: students.filter(
                student => student.status === 'ACTIVE',
            ).length,
            graduatedStudents: students.filter(
                student => student.status === 'GRADUATED',
            ).length,
            inactiveStudents: students.filter(
                student => student.status === 'INACTIVE',
            ).length,
            generalAverage: average,
            studentsByUniversity: {
                A: students.filter(
                    student => student.universityId === 'A',
                ).length,
                B: students.filter(
                    student => student.universityId === 'B',
                ).length,
                C: students.filter(
                    student => student.universityId === 'C',
                ).length,
            },
        };
    }

    async getAcademicDashboard() {
        const students: AcademicRecord[] =
            await this.universitiesService.findAll();

        const total = students.length;

        return {
            totalStudents: total,
            totalUniversities: new Set(
                students.map(student => student.universityId),
            ).size,
            students,
        };
    }
}
