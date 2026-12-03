
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { Student } from './student.interface';

@Entity('students')
export class StudentEntity implements Student {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  matricula!: string;

  @Column()
  documento!: string;

  @Column()
  nombres!: string;

  @Column()
  apellidos!: string;

  @Column()
  carrera!: string;

  @Column({ type: 'int' })
  semestre!: number;

  @Column({ type: 'float' })
  promedio!: number;

  @Column({
    type: 'enum',
    enum: ['ACTIVO', 'GRADUADO', 'RETIRADO'],
    default: 'ACTIVO',
  })
  estado!: 'ACTIVO' | 'GRADUADO' | 'RETIRADO';
}
