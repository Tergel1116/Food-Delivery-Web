export declare enum UserRole {
    USER = "USER",
    ADMIN = "ADMIN"
}
interface User extends Document {
    email: string;
    password: string;
    isVerified: boolean;
    resetPasswordOtp?: string;
    resetPasswordExpires?: Date;
    role: string;
    name: string;
    address: string;
    otpCode?: string;
    otpExpires?: Date;
    phoneNumber: string;
    userName: string;
    refreshToken: string;
    ttl?: Date;
}
export declare const UserModel: import("mongoose").Model<User, {}, {}, {}, import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, User>;
export {};
//# sourceMappingURL=user.schema.d.ts.map