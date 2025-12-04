import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiOkResponse, ApiResponse } from '@nestjs/swagger';

import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto, UserDto } from './dto';

@Controller('users')
export class UserController {
    public constructor(private readonly userService: UserService) {}

    @Get()
    @ApiOkResponse({ type: UserDto, isArray: true })
    public async findAll() {
        return await this.userService.findAll();
    }

    @Post()
    @ApiResponse({ type: UserDto })
    public async create(@Body() createUserDto: CreateUserDto): Promise<UserDto> {
        return await this.userService.createUser(createUserDto);
    }

    @Patch(':id')
    @ApiOkResponse({ type: UserDto, description: 'User data' })
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    public async update(@Param('id', ParseIntPipe) id: string, @Body() updateUserDto: UpdateUserDto) {
        // TODO
    }
}
