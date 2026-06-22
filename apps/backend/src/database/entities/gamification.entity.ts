import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';

export type GamificationTier = 'bronze' | 'silver' | 'gold';

@Entity('gamification')
export class Gamification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.rewards)
  user: User;

  @Column()
  badgeType: string;

  @Column({ default: 0 })
  xp: number;

  @Column({
    type: 'enum',
    enum: ['bronze', 'silver', 'gold'],
    default: 'bronze',
  })
  tier: GamificationTier;

  @CreateDateColumn()
  awardedAt: Date;
}
