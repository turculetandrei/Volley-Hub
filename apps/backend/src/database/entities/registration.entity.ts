import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Game } from './game.entity';
import { User } from './user.entity';

export type RegistrationStatus =
  | 'pending'
  | 'confirmed'
  | 'waitlist'
  | 'cancelled';

@Entity('registrations')
export class Registration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Game, (game) => game.registrations)
  game: Game;

  @ManyToOne(() => User, (user) => user.registrations, { eager: true })
  user: User;

  @Column({
    type: 'enum',
    enum: ['pending', 'confirmed', 'waitlist', 'cancelled'],
    default: 'confirmed',
  })
  status: RegistrationStatus;

  @Column({ default: 1 })
  numberOfPlayers: number;

  @Column({ type: 'simple-array', nullable: true })
  additionalPlayerNames: string[] | null;

  @Column({ type: 'text', nullable: true })
  preferredPosition: string | null;

  @Column({ default: false })
  noShow: boolean;

  @CreateDateColumn()
  registeredAt: Date;
}
