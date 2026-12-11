import {
    Controller,
    Post,
    Get,
    Patch,
    Body,
    Param,
    ParseIntPipe,
} from '@nestjs/common';

import { InternshipsService } from './internships.service';
import { CreateInternshipDto } from './dto/create-internship.dto';
import { UpdateInternshipStatusDto } from './dto/update-internship-status.dto';

@Controller('internships')
export class InternshipsController {

    constructor(
        private readonly internshipsService: InternshipsService,
    ) {}

    @Post()
    create(@Body() data: CreateInternshipDto) {
        return this.internshipsService.create(data);
    }

    @Get()
    findAll() {
        return this.internshipsService.findAll();
    }

    @Get('student/:matricula')
    findByStudent(
        @Param('matricula') matricula: string,
    ) {
        return this.internshipsService.findByStudent(matricula);
    }

    @Get(':id')
    findById(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.internshipsService.findById(id);
    }

    @Patch(':id/status')
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() data: UpdateInternshipStatusDto,
    ) {
        return this.internshipsService.updateStatus(id, data);
    }
}