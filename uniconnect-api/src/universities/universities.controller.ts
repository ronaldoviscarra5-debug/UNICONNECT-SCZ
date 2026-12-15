import { Controller, Get } from '@nestjs/common';
import { UniversitiesService } from './universities.service';

@Controller('universities')
export class UniversitiesController {

    constructor(
        private readonly service: UniversitiesService,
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
}
