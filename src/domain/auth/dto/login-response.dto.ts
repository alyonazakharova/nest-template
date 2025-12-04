import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
    @ApiProperty({ description: 'User role', example: 'admin' })
    public role!: string;
}
