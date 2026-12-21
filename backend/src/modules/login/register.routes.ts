import { Router } from 'express';
import { registerService } from './register.service.js';

export const registerRouter = Router();

registerRouter.post('/register', async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const name = typeof req.body?.name === 'string' ? req.body.name : undefined;

  if (!email || !email.includes('@') || password.length < 8) {
    return res
      .status(400)
      .json({ error: 'valid email and password (min 8 chars) are required' });
  }

  const result = await registerService.register(email, password, name);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return res.status(result.status).json(result.data);
});

registerRouter.get('/verify-email', (req, res) => {
  const token = typeof req.query?.token === 'string' ? req.query.token : '';
  const result = registerService.verifyEmail(token);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return res.status(result.status).json(result.data);
});

registerRouter.post('/resend-verification', async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'valid email is required' });
  }

  const result = await registerService.resendVerification(email);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return res.status(result.status).json(result.data);
});