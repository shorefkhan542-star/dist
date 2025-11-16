import { CookieService } from '@server/protect';
import { Role } from '@server/types';
import { Request } from 'express';
export interface TokenSignature {
    ip: string;
    browser: string;
    device: string;
    id: string;
    role: Role;
    remember: boolean;
    token: string;
}
export declare class TokenService extends CookieService {
    private tokenSignature;
    protected checkTokenSignature(decoded: TokenSignature | null, req: Request): boolean;
    protected rotateToken: (req: Request, payload: {
        id: string;
        role: Role;
        remember: boolean;
    }) => [string, string, string];
    get tokenToolkit(): {
        tokenSignature: (req: Request, user: {
            id: string;
            role: Role;
        }) => {
            ip: string;
            id: string;
            role: Role;
            browser: string;
            device: string;
        };
        checkTokenSignature: (decoded: TokenSignature | null, req: Request) => boolean;
        rotateToken: (req: Request, payload: {
            id: string;
            role: Role;
            remember: boolean;
        }) => [string, string, string];
    };
}
//# sourceMappingURL=TokenService.d.ts.map