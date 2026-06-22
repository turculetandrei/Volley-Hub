import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';

export type FriendshipStatus = 'pending' | 'accepted';

@Entity('friendships')
export class Friendship {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  requester: User;

  @ManyToOne(() => User, { eager: true })
  receiver: User;

  @Column({
    type: 'enum',
    enum: ['pending', 'accepted'],
    default: 'pending',
  })
  status: FriendshipStatus;

  @CreateDateColumn()
  connectedAt: Date;
}
