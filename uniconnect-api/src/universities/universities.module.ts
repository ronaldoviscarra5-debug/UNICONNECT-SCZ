import { Module } from '@nestjs/common';
import { UniversitiesController } from './universities.controller';
import { UniversitiesService } from './universities.service';
import { UniversityAAdapter } from './adapters/university-a-adapter';
import { UniversityBAdapter } from './adapters/university-b-adapter';

@Module({
    controllers: [UniversitiesController],
    providers: [
        UniversitiesService,
        UniversityAAdapter,
        UniversityBAdapter,
    ],
})
export class UniversitiesModule {}