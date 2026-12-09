import {
    IsString,
    IsNotEmpty,
    IsInt,
    IsNumber,
    IsIn,
    Min,
    Max,
    MaxLength,
} from 'class-validator';

import { Transform } from 'class-transformer';

export class CreateStudentDto {

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    matricula!: string;

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    documento!: string;

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombres!: string;

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    apellidos!: string;

    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    carrera!: string;

    @IsInt()
    @Min(1)
    @Max(10)
    semestre!: number;

    @IsNumber()
    @Min(0)
    @Max(100)
    promedio!: number;

    @IsIn(['ACTIVO', 'GRADUADO', 'RETIRADO'])
    estado!: 'ACTIVO' | 'GRADUADO' | 'RETIRADO';
}