export declare const verifyUserEmail: (receiver: string, verifyLink: string) => Promise<{
    success: boolean;
    error: import("resend").ErrorResponse;
    data?: never;
    err?: never;
} | {
    success: boolean;
    data: import("resend").CreateEmailResponseSuccess;
    error?: never;
    err?: never;
} | {
    success: boolean;
    err: unknown;
    error?: never;
    data?: never;
}>;
//# sourceMappingURL=mail-utils.d.ts.map