import { IUser, Role } from '@server/types';
import { RequestHandler } from 'express';
import { Model } from 'mongoose';
import { Passkeys } from '../../models/passkeys/passkeyModel';
import { AuthEngine } from './engine/AuthEngine';
export declare class AuthService extends AuthEngine {
    PassKeys: ReturnType<typeof Passkeys>;
    constructor(options: {
        model?: Model<IUser>;
        role: Role;
    });
    signup: RequestHandler;
    verify: RequestHandler;
    signin: RequestHandler;
    createSession: RequestHandler;
    refreshToken: RequestHandler;
    signout: RequestHandler;
    signoutSession: RequestHandler;
    signoutAllSession: RequestHandler;
    getProfile: RequestHandler;
    updateProfile: RequestHandler;
    sessions: RequestHandler;
    startRegistration: RequestHandler;
    finishRegistration: (origin: string) => RequestHandler;
    startAuthentication: RequestHandler;
    finishAuthentication: (origin: string) => RequestHandler;
    spyPasskeys: RequestHandler;
    unregisterPasskey: RequestHandler;
    startPasswordReset: (url: string) => RequestHandler;
    finishPasswordReset: RequestHandler;
    changePassword: RequestHandler;
    start2FASetup: RequestHandler;
    finish2FASetup: RequestHandler;
    verify2FASignIn: RequestHandler;
    remove2FA: RequestHandler;
    startBackupCodesSetup: RequestHandler;
    recoverBackupCodes: RequestHandler;
    verifyBackupCode: RequestHandler;
    startEmailChange: (url: string) => RequestHandler;
    finishEmailChange: RequestHandler;
    disconnectOauth: RequestHandler;
}
//# sourceMappingURL=AuthServices.d.ts.map