import { Router, type NextFunction, type Request, type Response } from 'express';
import { loginService } from './login.service.js';

export const loginRouter = Router();

export interface LoginRequest extends Request {
  user?: { id: string; email: string };
}

export function requireLogin(req: LoginRequest, res: Response, next: NextFunction) {
  const header = req.header('authorization') ?? '';
  const [scheme, token] = header.split(' ');
  if (scheme?.toLowerCase() !== 'bearer' || !token) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  const payload = loginService.verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'invalid or expired token' });
  }

  req.user = { id: payload.sub, email: payload.email };
  return next();
}

loginRouter.post('/login', (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }

  const result = loginService.login(email, password);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return res.status(result.status).json(result.data);
});

loginRouter.get('/me', requireLogin, (req: LoginRequest, res) => {
  return res.json({ user: req.user });
});