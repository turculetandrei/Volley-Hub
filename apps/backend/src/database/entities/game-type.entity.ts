import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export type GameTypeCategory = 'indoor' | 'beach' | 'mixed';

@Entity('game_types')
export class GameType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ['indoor', 'beach', 'mixed'] })
  category: GameTypeCategory;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column()
  surfaceType: string;

  @Column({ type: 'decimal', precision: 8, scale: 2 })
  basePricePerHour: number;

  @Column({ default: 90 })
  standardDuration: number;

  @Column({ type: 'text', nullable: true })
  restrictions: string | null;

  @Column({ type: 'text', nullable: true })
  photoUrl: string | null;

  @Column({ default: true })
  isActive: boolean;
}
