import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

@Entity()
export class AuditLog {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    action: string;

    @Column({ type: 'jsonb', nullable: true })
    details: Record<string, any>;

    @ManyToOne(() => User, user => user.auditLogs, { onDelete: 'SET NULL' })
    user: User;

    @CreateDateColumn()
    createdAt: Date;
}