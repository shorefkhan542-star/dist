import { Role } from '@server/types';
import { NextFunction, Request, RequestHandler, Response } from 'express';
export declare class OAuthService {
    private oauth;
    createSession: RequestHandler;
    googleAuth: RequestHandler;
    githubAuth: RequestHandler;
    twitterAuth: RequestHandler;
    facebookAuth: RequestHandler;
    discordAuth: RequestHandler;
    get oauthToolkit(): {
        oauth: <T>(req: Request & {
            role?: Role;
        }, res: Response, next: NextFunction, provider: string, options: {
            profileExtractor: (profile: T) => {
                email?: string;
                verified?: boolean;
                familyName?: string;
                givenName?: string;
                avatarUrl?: string;
            };
        }) => Promise<void>;
        createSession: RequestHandler;
        googleAuth: RequestHandler;
        githubAuth: RequestHandler;
        twitterAuth: RequestHandler;
        facebookAuth: RequestHandler;
        discordAuth: RequestHandler;
    };
}
//# sourceMappingURL=OAuthService.d.ts.map