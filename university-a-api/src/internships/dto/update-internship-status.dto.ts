import { IsIn } from 'class-validator';
import { InternshipStatus } from '../internship-application.entity';

export class UpdateInternshipStatusDto {
    @IsIn([
        InternshipStatus.APROBADA,
        InternshipStatus.RECHAZADA,
    ])
    estado: InternshipStatus;
}
