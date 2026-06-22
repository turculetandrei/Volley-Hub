import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { GameType } from './game-type.entity';
import { Venue } from './venue.entity';

export type SlotStatus = 'free' | 'occupied_hub' | 'occupied_third';

@Entity('slots')
export class Slot {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => GameType, { eager: true })
  gameType: GameType;

  @ManyToOne(() => Venue, { eager: true })
  venue: Venue;

  @Column({ type: 'enum', enum: ['free', 'occupied_hub', 'occupied_third'] })
  status: SlotStatus;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'time' })
  startTime: string;

  @Column({ type: 'time' })
  endTime: string;
}
