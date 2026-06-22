import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  JoinTable,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Venue } from './venue.entity';
import { GameType } from './game-type.entity';
import { Registration } from './registration.entity';
import { TeamBalance } from './team-balance.entity';
import { ChatMessage } from './chat-message.entity';

export type GameStatus =
  | 'open'
  | 'almost_full'
  | 'confirmed'
  | 'finished'
  | 'cancelled';

export type GameAccessType = 'public' | 'private';

export type GameGenderPolicy = 'mixed' | 'male_only' | 'female_only';

@Entity('games')
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ['open', 'almost_full', 'confirmed', 'finished', 'cancelled'],
    default: 'open',
  })
  status: GameStatus;

  @ManyToOne(() => User, (user) => user.organizedGames, { eager: true })
  organizer: User;

  @ManyToOne(() => Venue, (venue) => venue.games, {
    nullable: true,
    eager: true,
  })
  venue: Venue | null;

  @ManyToMany(() => GameType)
  @JoinTable({ name: 'game_game_types' })
  gameTypes: GameType[];

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ default: 'public' })
  type: GameAccessType;

  @Column({ type: 'varchar', nullable: true, length: 6 })
  accessCode: string | null;

  @Column()
  totalSlots: number;

  @Column()
  minPlayers: number;

  @Column({ default: 0 })
  occupiedSlots: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  totalCost: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 0 })
  costPerPlayer: number;

  @Column({ nullable: true, type: 'text' })
  specialNotes: string | null;

  @Column({ type: 'timestamp' })
  startDateTime: Date;

  @Column({ default: 90 })
  estimatedDuration: number;

  @Column({ default: false })
  waitlistEnabled: boolean;

  @Column({
    type: 'enum',
    enum: ['mixed', 'male_only', 'female_only'],
    default: 'mixed',
  })
  genderPolicy: GameGenderPolicy;

  @Column({ default: 120 })
  lateCancelThresholdHours: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Registration, (registration) => registration.game)
  registrations: Registration[];

  @OneToOne(() => TeamBalance, (balance) => balance.game)
  teamBalance: TeamBalance | null;

  @OneToMany(() => ChatMessage, (message) => message.game)
  messages: ChatMessage[];
}
