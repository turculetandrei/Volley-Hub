import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Game } from './game.entity';
import { User } from './user.entity';

export type ChatMessageType = 'normal' | 'announcement';

@Entity('chat_messages')
export class ChatMessage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Game, (game) => game.messages)
  game: Game;

  @ManyToOne(() => User, { eager: true })
  sender: User;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'enum', enum: ['normal', 'announcement'], default: 'normal' })
  type: ChatMessageType;

  @Column({ default: false })
  isPinned: boolean;

  @CreateDateColumn()
  timestamp: Date;
}
