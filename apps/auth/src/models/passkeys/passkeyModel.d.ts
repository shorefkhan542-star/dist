import { AuthenticatorTransportFuture, Uint8Array_ } from '@simplewebauthn/server';
import { Document, Model, Types } from 'mongoose';
interface Passkey extends Document {
    user: Types.ObjectId;
    name?: string;
    device?: string;
    browser?: string;
    formFactor?: string;
    webAuthnUserID: Uint8Array_;
    credentialID: string;
    id: string;
    publicKey: string;
    counter: number;
    transports: AuthenticatorTransportFuture[];
    deviceType: string;
    backedUp: boolean;
    createdAt: Date;
}
export declare const Passkeys: (ref: string) => Model<Passkey>;
export {};
//# sourceMappingURL=passkeyModel.d.ts.map