import { Injectable } from '@nestjs/common';
import { UniversityAAdapter } from './adapters/university-a-adapter';
import { UniversityBAdapter } from './adapters/university-b-adapter';
import { AcademicRecord } from './interfaces/academic-record.interface';

@Injectable()
export class UniversitiesService {

    constructor(
        private readonly universityA: UniversityAAdapter,
        private readonly universityB: UniversityBAdapter,
    ) {}

    async findAll(): Promise<AcademicRecord[]> {

        const [studentsA, studentsB] = await Promise.all([
            this.universityA.getStudents(),
            this.universityB.getStudents(),
        ]);

        return [...studentsA, ...studentsB];
    }

    async findUniversityA(): Promise<AcademicRecord[]> {
        return this.universityA.getStudents();
    }

    async findUniversityB(): Promise<AcademicRecord[]> {
        return this.universityB.getStudents();
    }
}