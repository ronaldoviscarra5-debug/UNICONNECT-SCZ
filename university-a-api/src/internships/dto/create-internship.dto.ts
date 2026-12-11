import {
    IsString,
    IsNotEmpty,
    IsInt,
    Min,
    Max,
    IsEnum,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { InternshipModality } from '../internship-application.entity';

export class CreateInternshipDto {
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    matricula: string;

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    empresa: string;

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    area: string;

    @IsInt()
    @Min(120)
    @Max(480)
    horas: number;

    @IsEnum(InternshipModality)
    modalidad: InternshipModality;
}