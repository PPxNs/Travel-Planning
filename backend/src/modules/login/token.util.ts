import crypto from 'node:crypto';

export interface AuthTokenPayload {
  sub: string; // user id
  email: string;
  name?: string;
  iat: number; 
  exp: number; 
}

const DEFAULT_TTL_SECONDS = 60 * 60 * 24; // 24 ชั่วโมง

function getSecret(): string {
  const secret = process.env.LOGIN_SECRET;
  if (!secret || secret === 'change-me-to-a-long-random-secret') {
    throw new Error('LOGIN_SECRET is not configured');
  }
  return secret;
}

function toBase64Url(input: string | Buffer): string {
  return Buffer.from(input).toString('base64url');
}

function signPart(data: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(data).digest('base64url');
}

export function signAuthToken(
  user: { id: string; email: string; name?: string },
  ttlSeconds = DEFAULT_TTL_SECONDS
): { token: string; expiresIn: number } {
  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload: AuthTokenPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    iat: now,
    exp: now + ttlSeconds,
  };
  const body = toBase64Url(JSON.stringify(payload));
  const unsigned = `${header}.${body}`;
  const signature = signPart(unsigned, getSecret());

  return {
    token: `${unsigned}.${signature}`,
    expiresIn: ttlSeconds,
  };
}

export function verifyAuthToken(token: string): AuthTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [header, body, signature] = parts;
  const unsigned = `${header}.${body}`;

  let expectedSig: string;
  try {
    expectedSig = signPart(unsigned, getSecret());
  } catch {
    return null;
  }

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as AuthTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!payload?.sub || typeof payload.exp !== 'number' || payload.exp <= now) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}