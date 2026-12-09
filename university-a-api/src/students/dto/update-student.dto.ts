import {
    IsString,
    IsNotEmpty,
    IsInt,
    IsNumber,
    IsIn,
    Min,
    Max,
    MaxLength,
    ValidateIf,
} from 'class-validator';

import { Transform } from 'class-transformer';

export class UpdateStudentDto {

    @ValidateIf((_, value) => value !== undefined)
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    matricula?: string;

    @ValidateIf((_, value) => value !== undefined)
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    documento?: string;

    @ValidateIf((_, value) => value !== undefined)
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombres?: string;

    @ValidateIf((_, value) => value !== undefined)
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    apellidos?: string;

    @ValidateIf((_, value) => value !== undefined)
    @Transform(({ value }) =>
        typeof value === 'string' ? value.trim() : value
    )
    @IsString()
    @IsNotEmpty()
    @MaxLength(150)
    carrera?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsInt()
    @Min(1)
    @Max(10)
    semestre?: number;

    @ValidateIf((_, value) => value !== undefined)
    @IsNumber()
    @Min(0)
    @Max(100)
    promedio?: number;

    @ValidateIf((_, value) => value !== undefined)
    @IsIn(['ACTIVO', 'GRADUADO', 'RETIRADO'])
    estado?: 'ACTIVO' | 'GRADUADO' | 'RETIRADO';
}