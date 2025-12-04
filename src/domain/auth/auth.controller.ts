import { Body, Controller, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';

import { AuthService } from './auth.service';
import { CurrentUser, Public } from './decorators';
import { Token } from './enums';
import { setCookieOptions } from './utils';

import type { TokenPair } from './interfaces';
import type { Request, Response } from 'express';
import { ApiNoContentResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { LoginRequestDto, LoginResponseDto } from './dto';
import { Config } from 'src/infrastructure/config/config';

@Controller()
export class AuthController {
    public constructor(
        private readonly config: Config,
        private readonly authService: AuthService,
    ) {}

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    public async login(
        @Body() loginDto: LoginRequestDto,
        @Res({ passthrough: true }) response: Response,
    ): Promise<LoginResponseDto> {
        const { accessToken, refreshToken, ...loginResponse } = await this.authService.login(loginDto);
        this.setTokensInCookies({ accessToken, refreshToken }, response);
        return loginResponse;
    }

    @Post('logout')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiNoContentResponse({ description: 'Successfully logged out' })
    @ApiUnauthorizedResponse({ description: 'No valid cookies found' })
    public async logout(
        @Req() req: Request,
        @CurrentUser('sub') userId: number,
        @Res({ passthrough: true }) response: Response,
    ) {
        await this.authService.logout(userId);
        this.clearCookies(response);
    }

    private setTokensInCookies(tokens: TokenPair, res: Response): void {
        res.cookie(Token.ACCESS, tokens.accessToken, setCookieOptions(this.config.env));
        res.cookie(Token.REFRESH, tokens.refreshToken, setCookieOptions(this.config.env));
    }

    private clearCookies(res: Response): void {
        res.clearCookie(Token.ACCESS);
        res.clearCookie(Token.REFRESH);
    }
}
