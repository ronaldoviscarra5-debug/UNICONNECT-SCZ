import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { InternshipsController } from './internships.controller';
import { InternshipsService } from './internships.service';
import { InternshipApplication } from './internship-application.entity';
import { StudentsModule } from '../students/students.module';

import { INTERNSHIPS_REPOSITORY } from './repositories/internship.repository.interface';
import { TypeOrmInternshipRepository } from './repositories/typeorm-internship.repository';

@Module({
    imports: [
        TypeOrmModule.forFeature([InternshipApplication]),
        StudentsModule,
    ],
    controllers: [InternshipsController],
    providers: [
        InternshipsService,
        {
            provide: INTERNSHIPS_REPOSITORY,
            useClass: TypeOrmInternshipRepository,
        },
    ],
})
export class InternshipsModule {}