import { Controller, Get } from '@nestjs/common';
import { UniversitiesService } from './universities.service';
import { AcademicFacade } from './facades/academic.facade';

@Controller('universities')
export class UniversitiesController {

    constructor(
        private readonly service: UniversitiesService,
        private readonly academicFacade: AcademicFacade,
    ) {}

    @Get('students')
    findAll() {
        return this.service.findAll();
    }

    @Get('a/students')
    findUniversityA() {
        return this.service.findUniversityA();
    }

    @Get('b/students')
    findUniversityB() {
        return this.service.findUniversityB();
    }

    @Get('c/students')
    findUniversityC() {
        return this.service.findUniversityC();
    }

    @Get('overview')
    getAcademicOverview() {
        return this.academicFacade.getAcademicOverview();
    }

    @Get('dashboard')
    getAcademicDashboard() {
        return this.academicFacade.getAcademicDashboard();
    }
}
