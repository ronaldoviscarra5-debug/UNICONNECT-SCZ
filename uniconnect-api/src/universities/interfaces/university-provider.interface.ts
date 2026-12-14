import { AcademicRecord } from './academic-record.interface';

export interface UniversityProvider {
    getStudents(): Promise<AcademicRecord[]>;
}