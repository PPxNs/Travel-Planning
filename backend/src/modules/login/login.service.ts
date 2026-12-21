import crypto from 'node:crypto';
import { loginStore, type LoginStore } from './login.store.js';
import type { AuthServiceResult, LoginTokenPayload, PublicUser } from './login.types.js';
import { signAuthToken } from './token.util.js';


const TOKEN_SECRET = process.env.LOGIN_SECRET || 'dev-only-change-me';
const TOKEN_TTL_SECONDS = 60 * 60 * 24; // 24h

function toBase64Url(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64url');
}

function fromBase64Url(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function signToken(payload: LoginTokenPayload): string {
  const encodedPayload = toBase64Url(JSON.stringify(payload));
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

export class LoginService {
  constructor(private readonly store: LoginStore = loginStore) {}

  login(
    emailRaw: string,
    password: string
  ): AuthServiceResult<{
      token: string;
      tokenType: 'Bearer';
      expiresIn: number;
      user: PublicUser;
    }> {
    const email = emailRaw.trim().toLowerCase();
    const user = this.store.usersByEmail.get(email);
    if (!user) {
      return { ok: false, status: 401, error: 'invalid credentials' };
    }

    const candidateHash = hashPassword(password, user.salt);
    const valid = crypto.timingSafeEqual(
      Buffer.from(user.passwordHash, 'hex'),
      Buffer.from(candidateHash, 'hex')
    );

    if (!valid) {
      return { ok: false, status: 401, error: 'invalid credentials' };
    }

    if (!user.emailVerified) {
      return { ok: false, status: 403, error: 'email not verified' };
    }

    const { token, expiresIn } = signAuthToken({
      id: user.id,
      email: user.email,
      name: user.name,
    });

    return {
      ok: true,
      status: 200,
      data: {
        token,
        tokenType: 'Bearer',
        expiresIn,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          emailVerified: user.emailVerified,
        },
      },
    };
  }

  verifyToken(token: string): LoginTokenPayload | null {
    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [encodedPayload, signature] = parts;
    const expectedSig = crypto
      .createHmac('sha256', TOKEN_SECRET)
      .update(encodedPayload)
      .digest('base64url');

    const sigBuf = Buffer.from(signature);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

    try {
      const payload = JSON.parse(fromBase64Url(encodedPayload)) as LoginTokenPayload;
      if (typeof payload.exp !== 'number' || payload.exp * 1000 < Date.now()) {
        return null;
      }
      return payload;
    } catch {
      return null;
    }
  }
}

export const loginService = new LoginService();