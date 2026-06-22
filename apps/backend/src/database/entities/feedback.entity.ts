import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Game } from './game.entity';

@Entity('feedback')
export class Feedback {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  reviewer: User;

  @ManyToOne(() => User, { eager: true })
  reviewee: User;

  @ManyToOne(() => Game)
  game: Game;

  @Column({ type: 'int' })
  starRating: number;

  @Column({ type: 'text', nullable: true })
  comment: string | null;

  @Column({ default: false })
  isMvpVote: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
