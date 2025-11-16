import { Document } from 'mongoose';
export interface PasswordForgot extends Document {
    userId: string;
    token: string;
    createdAt: Date;
    passwordChangedAt?: Date;
    passwordResetExpires?: Date;
    createResetToken: (id: string) => string;
}
export declare const PasswordForgotModel: import("mongoose").Model<PasswordForgot, {}, {}, {}, Document<unknown, {}, PasswordForgot, {}, {}> & PasswordForgot & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=passwordChangeModel.d.ts.map