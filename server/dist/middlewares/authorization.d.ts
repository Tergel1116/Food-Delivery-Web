import { Request, Response, NextFunction } from "express";
export declare const authorization: (allowedRoles: string[]) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=authorization.d.ts.map