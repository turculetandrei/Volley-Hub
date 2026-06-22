import {
  Column,
  CreateDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SkillMatrix } from './skill-matrix.entity';
import { Registration } from './registration.entity';
import { Game } from './game.entity';
import { Gamification } from './gamification.entity';

export type UserRole = 'admin' | 'organizer' | 'player';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ['admin', 'organizer', 'player'],
    default: 'player',
  })
  role: UserRole;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column({ nullable: true, type: 'text' })
  address: string | null;

  @Column({ nullable: true, type: 'text' })
  avatarUrl: string | null;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 100 })
  reliabilityScore: number;

  @Column({ default: 0 })
  noShowCount: number;

  @Column({ default: 0 })
  gamesPlayed: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @OneToOne(() => SkillMatrix, (skill) => skill.user, {
    cascade: true,
    eager: true,
  })
  skillMatrix: SkillMatrix;

  @OneToMany(() => Registration, (registration) => registration.user)
  registrations: Registration[];

  @OneToMany(() => Game, (game) => game.organizer)
  organizedGames: Game[];

  @OneToMany(() => Gamification, (reward) => reward.user)
  rewards: Gamification[];

  @ManyToMany(() => User)
  @JoinTable({
    name: 'user_friends',
    joinColumn: { name: 'user_id' },
    inverseJoinColumn: { name: 'friend_id' },
  })
  friends: User[];
}
