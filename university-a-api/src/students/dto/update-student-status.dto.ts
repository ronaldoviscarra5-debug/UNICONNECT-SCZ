import { IsIn, IsNotEmpty } from 'class-validator';

export class UpdateStudentStatusDto {

    @IsNotEmpty({
        message: 'El estado académico es obligatorio',
    })
    @IsIn(['ACTIVO', 'GRADUADO', 'RETIRADO'], {
        message: 'El estado debe ser ACTIVO, GRADUADO o RETIRADO',
    })
    estado!: 'ACTIVO' | 'GRADUADO' | 'RETIRADO';
}