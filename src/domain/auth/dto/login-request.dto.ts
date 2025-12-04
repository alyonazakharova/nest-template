import { ApiProperty } from '@nestjs/swagger';
import { MinLength, IsEmail } from 'class-validator';

export class LoginRequestDto {
    @ApiProperty({ example: 'user@system.com' })
    @IsEmail()
    public username!: string;

    @ApiProperty({ example: 'password' })
    @MinLength(6)
    public password!: string;
}
