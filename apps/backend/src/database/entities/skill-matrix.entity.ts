import {
  Column,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('skill_matrix')
export class SkillMatrix {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, (user) => user.skillMatrix)
  @JoinColumn()
  user: User;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 5 })
  serve: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 5 })
  receive: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 5 })
  set: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 5 })
  attack: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 5 })
  block: number;

  @Column({ type: 'decimal', precision: 4, scale: 1, default: 5 })
  generalLevel: number;

  @Column({ nullable: true, type: 'text' })
  description: string | null;

  @UpdateDateColumn()
  updatedAt: Date;
}
