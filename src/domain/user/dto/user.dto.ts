import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
    @ApiProperty({ example: 111 })
    public id!: number;

    @ApiProperty({ example: 'johndoe@example.com' })
    public username!: string;

    @ApiProperty({ example: 'John' })
    public firstName!: string;

    @ApiProperty({ example: 'Doe' })
    public lastName!: string;

    @ApiProperty({ example: 'admin' })
    public role!: string;
}
