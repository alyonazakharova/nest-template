import { TokenPayload } from '../auth/interfaces';

declare module 'express-serve-static-core' {
    interface Request {
        user?: TokenPayload;
    }
}
