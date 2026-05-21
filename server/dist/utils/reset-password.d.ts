export declare const ResetPasswordVerificationEmail: (receiver: string, resetLink: string) => Promise<{
    success: boolean;
    data: import("resend").CreateEmailResponseSuccess | null;
    error?: never;
} | {
    success: boolean;
    error: unknown;
    data?: never;
}>;
//# sourceMappingURL=reset-password.d.ts.map