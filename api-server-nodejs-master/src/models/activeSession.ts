import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export default class ActiveSession {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'text', nullable: false })
  token!: string;

  @Column({ type: 'text', nullable: false })
  userId!: string;
}
