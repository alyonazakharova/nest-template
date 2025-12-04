export interface UserTokenData {
    iat?: any;
    exp?: any;
    /** User id */
    sub: number;
    username: string;
    role: string;
}
