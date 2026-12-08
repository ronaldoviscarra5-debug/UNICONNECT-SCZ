import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { StudentEntity } from './students.entity';

import {
    STUDENTS_REPOSITORY,
} from './repositories/student.repository.interface';

import {
    TypeOrmStudentRepository,
} from './repositories/typeorm-students.repository';

import {
    MemoryStudentRepository,
} from './repositories/memory-students.repository';

@Module({
    imports: [
        TypeOrmModule.forFeature([StudentEntity]),
    ],

    controllers: [
        StudentsController,
    ],

    providers: [
        StudentsService,

        {
            provide: STUDENTS_REPOSITORY,
            useClass: TypeOrmStudentRepository,
        },

        MemoryStudentRepository,
    ],

    exports: [
        StudentsService,
    ],
})
export class StudentsModule {}