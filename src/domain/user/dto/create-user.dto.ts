/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, Length, Matches } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'username' })
    @Length(5, 100)
    @Transform(({ value }) => value?.toLowerCase().trim())
    public username!: string;

    @ApiProperty({
        description:
            'Password longer than 6 characters containing at least one lowercase letter, one uppercase letter, one number, and one special character',
        example: 'ZXCasd123!',
    })
    @IsString()
    @Length(6, 100)
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    public password!: string;

    @ApiProperty({ example: 'John' })
    @IsString()
    @Transform(({ value }) => value?.toLowerCase().trim())
    public firstName!: string;

    @ApiProperty({ example: 'Doe' })
    @IsString()
    @Transform(({ value }) => value?.toLowerCase().trim())
    public lastName!: string;

    @ApiProperty({ example: 'admin' })
    @IsString()
    public role!: string;
}
