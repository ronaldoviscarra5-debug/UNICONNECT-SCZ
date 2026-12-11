import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { StudentEntity } from '../students/students.entity';

export enum InternshipModality {
  PRESENCIAL = 'PRESENCIAL',
  REMOTA = 'REMOTA',
  HIBRIDA = 'HIBRIDA',
}

export enum InternshipStatus {
  PENDIENTE = 'PENDIENTE',
  APROBADA = 'APROBADA',
  RECHAZADA = 'RECHAZADA',
}

@Entity('internship_applications')
export class InternshipApplication {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  matricula: string;

  @Column()
  empresa: string;

  @Column()
  area: string;

  @Column({ type: 'int' })
  horas: number;

  @Column({
    type: 'enum',
    enum: InternshipModality,
  })
  modalidad: InternshipModality;

  @Column({
    type: 'enum',
    enum: InternshipStatus,
    default: InternshipStatus.PENDIENTE,
  })
  estado: InternshipStatus;

  @CreateDateColumn()
  fechaSolicitud: Date;

  @ManyToOne(() => StudentEntity, {
    nullable: false,
  })
  @JoinColumn({
    name: 'matricula',
    referencedColumnName: 'matricula',
  })
  estudiante: StudentEntity;
}