import {
  Column,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Game } from './game.entity';

@Entity('team_balance')
export class TeamBalance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Game, (game) => game.teamBalance)
  @JoinColumn()
  game: Game;

  @Column({ type: 'simple-array', nullable: true })
  teamA: string[] | null;

  @Column({ type: 'simple-array', nullable: true })
  teamB: string[] | null;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  powerScoreA: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  powerScoreB: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  balanceDelta: number;

  @Column({ nullable: true, type: 'text' })
  aiExplanation: string | null;

  @UpdateDateColumn()
  generatedAt: Date;
}
