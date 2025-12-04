import { Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto, UserDto } from './dto';
import { User, UserRepository } from './repository';

@Injectable()
export class UserService {
    public constructor(private readonly userRepository: UserRepository) {}

    public async createUser(createDto: CreateUserDto): Promise<UserDto> {
        const user = await this.userRepository.create({
            username: createDto.username,
            password: bcrypt.hashSync(createDto.password, 10),
            role: createDto.role,
            firstName: createDto.firstName,
            lastName: createDto.lastName,
        });
        return this.mapEntityToDto(user);
    }

    public async findAll(): Promise<UserDto[]> {
        const users = await this.userRepository.findAll();
        return users.map((user) => this.mapEntityToDto(user));
    }

    public async findUserByUsername(username: string): Promise<User | null> {
        return await this.userRepository.findByUsername(username);
    }

    public async findUserById(userId: number): Promise<User | null> {
        return await this.userRepository.findById(userId);
    }

    public async updateUser(id: number, data: Partial<User>): Promise<UserDto> {
        const user = await this.userRepository.update(id, data);
        if (!user) {
            throw new NotFoundException();
        }
        return this.mapEntityToDto(user);
    }

    private mapEntityToDto(user: User): UserDto {
        return {
            id: user.id,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
        };
    }
}
