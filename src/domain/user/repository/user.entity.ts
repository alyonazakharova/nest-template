import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    public id!: number;

    @Column({ type: 'varchar', length: 100, unique: true })
    public username!: string;

    @Column({ type: 'varchar', length: 100 })
    public password!: string;

    @Column({ name: 'first_name', type: 'varchar', length: 50 })
    public firstName!: string;

    @Column({ name: 'last_name', type: 'varchar', length: 50 })
    public lastName!: string;

    @Column({ type: 'varchar', length: 20 })
    public role!: string;

    @Column({
        name: 'last_login',
        type: 'timestamptz',
        nullable: true,
    })
    public lastLogin!: Date | null;

    @Column({
        name: 'refresh_token',
        type: 'text',
        nullable: true,
    })
    public refreshToken!: string | null;
}
