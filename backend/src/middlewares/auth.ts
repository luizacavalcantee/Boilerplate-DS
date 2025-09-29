import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

declare module 'express' {
  interface Request {
    userId?: string;
  }
}

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return next({ status: 401, message: 'Token não fornecido.' });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return next({ status: 401, message: 'Formato do token inválido.' });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { id: string };

    req.userId = decoded.id;

    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next({ status: 401, message: 'Token de autenticação inválido.' });
    }
    return next({ status: 500, message: 'Erro na validação de token.' });
  }
};

export default authMiddleware;
