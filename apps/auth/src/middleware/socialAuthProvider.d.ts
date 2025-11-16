import { Role } from '@server/types';
import { NextFunction, Request, Response } from 'express';
export declare const socialAuthProvider: (provider: string, role: Role, _id?: string) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=socialAuthProvider.d.ts.map