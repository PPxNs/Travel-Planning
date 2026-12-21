import type { NextFunction, Request, Response } from 'express';
import { verifyAuthToken } from './token.util.js';

export interface AuthenticatedUser {
  id: string;
  email: string;
  name?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export function requireLogin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.header('authorization') ?? req.header('Authorization');
  if (!authHeader) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  const [scheme, token] = authHeader.trim().split(/\s+/);
  if (scheme?.toLowerCase() !== 'bearer' || !token) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  const payload = verifyAuthToken(token);
  if (!payload) {
    res.status(401).json({ error: 'invalid or expired token' });
    return;
  }

  req.user = {
    id: payload.sub,
    email: payload.email,
    name: payload.name,
  };

  next();
}