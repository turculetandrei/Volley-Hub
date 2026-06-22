import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Slot } from './slot.entity';
import { Game } from './game.entity';

@Entity('venues')
export class Venue {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 12 })
  maxCapacity: number;

  @Column({ default: true })
  isOperational: boolean;

  @Column({ type: 'text', nullable: true })
  address: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude: number | null;

  @Column({ type: 'text', nullable: true })
  amenities: string | null;

  @Column({ type: 'simple-array', nullable: true })
  photos: string[] | null;

  @Column({ type: 'decimal', precision: 3, scale: 1, default: 0 })
  averageRating: number;

  @Column({ default: 0 })
  reviewCount: number;

  @OneToMany(() => Slot, (slot) => slot.venue)
  slots: Slot[];

  @OneToMany(() => Game, (game) => game.venue)
  games: Game[];
}
