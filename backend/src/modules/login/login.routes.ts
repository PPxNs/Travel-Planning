import { Router} from 'express';
import { loginService } from './login.service.js';
import { requireLogin } from './auth.middleware.js';

export const loginRouter = Router();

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

loginRouter.get('/me', requireLogin, (req, res) => {
  return res.json({ user: req.user });
});