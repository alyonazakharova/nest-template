import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';

@Injectable()
export class UserRepository {
    public constructor(
        @InjectRepository(User)
        private readonly repository: Repository<User>,
    ) {}

    public async create(createDto: Omit<User, 'id' | 'lastLogin' | 'refreshToken'>): Promise<User> {
        const user = this.repository.create(createDto);
        return await this.repository.save(user);
    }

    public async findAll(): Promise<User[]> {
        return await this.repository.find({});
    }

    public async findById(id: number): Promise<User | null> {
        return await this.repository.findOneBy({ id });
    }

    public async findByUsername(username: string): Promise<User | null> {
        return await this.repository.findOneBy({ username });
    }

    public async update(id: number, updateDto: Partial<User>): Promise<User | null> {
        const entity = await this.findById(id);
        if (!entity) {
            return null;
        }
        const updated = this.repository.merge(entity, updateDto);
        return await this.repository.save(updated);
    }

    public async delete(id: string): Promise<boolean> {
        const result = await this.repository.delete(id);
        return !!result.affected;
    }
}
