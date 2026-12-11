import {
    InternshipApplication,
    InternshipStatus,
} from '../internship-application.entity';

import { CreateInternshipDto } from '../dto/create-internship.dto';

export const INTERNSHIPS_REPOSITORY = Symbol(
    'INTERNSHIPS_REPOSITORY',
);

export interface InternshipsRepository {

    create(
        data: CreateInternshipDto,
    ): Promise<InternshipApplication>;

    findExisting(
        matricula: string,
    ): Promise<InternshipApplication | null>;

    findAll(): Promise<InternshipApplication[]>;

    findById(
        id: number,
    ): Promise<InternshipApplication | null>;

    findByStudent(
        matricula: string,
    ): Promise<InternshipApplication[]>;

    updateStatus(
        id: number,
        estado: InternshipStatus,
    ): Promise<InternshipApplication | null>;
}