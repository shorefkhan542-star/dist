import { Decipheriv } from '@server/security';
import { IUser } from '@server/types';
import { Request, Response } from 'express';
import { TokenService } from './TokenService';
export declare class AuthEngine extends TokenService {
    protected getDeviceInfo: (req: Request) => {
        city: string;
        country: string;
        lat: number;
        lng: number;
        deviceType: string;
        os: string;
        version: string;
        browser: string;
        userAgent: string;
        ip: string | undefined;
        date: number;
    };
    protected getLocationInfo: (req: Request) => {
        city: string;
        country: string;
        lat: number;
        lng: number;
    };
    protected creatOtp: (req: Request, data: object) => Promise<{
        token: string;
        solidOTP: number;
    }>;
    protected storeSession: (req: Request, payload: {
        user: IUser;
        accessToken: string;
    }) => Promise<void>;
    protected rotateSession: (payload: {
        id: string;
        oldToken: string;
        newToken: string;
    }) => Promise<void>;
    protected removeASession: (res: Response, payload: {
        id: string;
        token: string;
    }) => Promise<void>;
    protected resetSecurity: (res: Response, payload: {
        id: string;
    }) => Promise<void>;
    protected removeOtherSessions: (req: Request, payload: {
        id: string;
    }) => Promise<void>;
    protected pending2FA: (res: Response, payload: {
        id: string;
        remember: boolean;
        password: string;
    }) => Promise<void>;
    protected encryptBackupCodes: (codes: string[]) => Promise<Decipheriv[]>;
    protected decryptBackupCodes: (codes: Decipheriv[]) => Promise<string[]>;
    protected recoveryCodes: (count?: number, codeLength?: number) => string[];
    protected formatBackupCode: (code: string, chunkSize?: number) => string;
    protected getPending2FAUser: (req: Request, res: Response) => Promise<{
        secureUser: IUser;
        basicUser: IUser;
        remember: boolean;
    } | null>;
    protected setCacheUser: (user: IUser) => Promise<void>;
    get engineToolkit(): {
        getDeviceInfo: (req: Request) => {
            city: string;
            country: string;
            lat: number;
            lng: number;
            deviceType: string;
            os: string;
            version: string;
            browser: string;
            userAgent: string;
            ip: string | undefined;
            date: number;
        };
        getLocationInfo: (req: Request) => {
            city: string;
            country: string;
            lat: number;
            lng: number;
        };
        creatOtp: (req: Request, data: object) => Promise<{
            token: string;
            solidOTP: number;
        }>;
        storeSession: (req: Request, payload: {
            user: IUser;
            accessToken: string;
        }) => Promise<void>;
        rotateSession: (payload: {
            id: string;
            oldToken: string;
            newToken: string;
        }) => Promise<void>;
        removeASession: (res: Response, payload: {
            id: string;
            token: string;
        }) => Promise<void>;
        resetSecurity: (res: Response, payload: {
            id: string;
        }) => Promise<void>;
        removeOtherSessions: (req: Request, payload: {
            id: string;
        }) => Promise<void>;
        pending2FA: (res: Response, payload: {
            id: string;
            remember: boolean;
            password: string;
        }) => Promise<void>;
        setCacheUser: (user: IUser) => Promise<void>;
    };
}
//# sourceMappingURL=AuthEngine.d.ts.map