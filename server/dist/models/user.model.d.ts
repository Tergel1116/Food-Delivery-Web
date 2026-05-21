import { Model } from "mongoose";
declare enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}
type User = {
    _id?: string;
    email: string;
    password: string;
    phoneNumber: string;
    address: string;
    role: UserRole;
    name: string;
    isVerified: boolean;
    ttl?: Date;
    verificationToken?: string;
    refreshToken: string;
    resetPasswordOtp?: string;
    resetPasswordExpires?: Date;
};
export declare const UserModel: Model<User>;
export {};
//# sourceMappingURL=user.model.d.ts.map