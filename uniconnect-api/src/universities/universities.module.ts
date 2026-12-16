import { Module } from '@nestjs/common';
import { UniversitiesController } from './universities.controller';
import { UniversitiesService } from './universities.service';
import { UniversityAAdapter } from './adapters/university-a-adapter';
import { UniversityBAdapter } from './adapters/university-b-adapter';
import { UniversityCAdapter } from './adapters/university-c-adapter';
import { AcademicFacade } from './facades/academic.facade';

@Module({
    controllers: [UniversitiesController],
    providers: [
        UniversitiesService,
        UniversityAAdapter,
        UniversityBAdapter,
        UniversityCAdapter,
        AcademicFacade,
    ],
    exports: [AcademicFacade],
})
export class UniversitiesModule {}
