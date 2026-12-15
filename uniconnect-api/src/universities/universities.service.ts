import { Injectable } from '@nestjs/common';
import { UniversityAAdapter } from './adapters/university-a-adapter';
import { UniversityBAdapter } from './adapters/university-b-adapter';
import { UniversityCAdapter } from './adapters/university-c-adapter';
import { AcademicRecord } from './interfaces/academic-record.interface';

@Injectable()
export class UniversitiesService {

    constructor(
        private readonly universityA: UniversityAAdapter,
        private readonly universityB: UniversityBAdapter,
        private readonly universityC: UniversityCAdapter,
    ) {}

    async findAll(): Promise<AcademicRecord[]> {

        const [studentsA, studentsB, studentsC] = await Promise.all([
            this.universityA.getStudents(),
            this.universityB.getStudents(),
            this.universityC.getStudents(),
        ]);

        return [...studentsA, ...studentsB, ...studentsC];
    }

    async findUniversityA(): Promise<AcademicRecord[]> {
        return this.universityA.getStudents();
    }

    async findUniversityB(): Promise<AcademicRecord[]> {
        return this.universityB.getStudents();
    }

    async findUniversityC(): Promise<AcademicRecord[]> {
        return this.universityC.getStudents();
    }
}
