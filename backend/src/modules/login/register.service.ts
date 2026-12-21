import crypto from 'node:crypto';
import { loginStore, type LoginStore } from './login.store.js';
import { mailerService, type MailerService } from './mailer.service.js';
import type { AuthServiceResult, PublicUser, UserRecord } from './login.types.js';

const APP_BASE_URL = process.env.APP_URL || 'http://localhost:3000';
const VERIFY_TTL_MINUTES = 30;

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function hashToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

function toPublicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    emailVerified: user.emailVerified,
  };
}

export class RegisterService {
  constructor(
    private readonly store: LoginStore = loginStore,
    private readonly mailer: MailerService = mailerService
  ) {}

  async register(
    emailRaw: string,
    password: string,
    nameRaw?: string
  ): Promise<AuthServiceResult<{ message: string; user: PublicUser }>> {
    const email = emailRaw.trim().toLowerCase();
    if (this.store.usersByEmail.has(email)) {
      return { ok: false, status: 409, error: 'email already exists' };
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const user: UserRecord = {
      id: this.store.nextUserId(),
      email,
      name: (nameRaw ?? email.split('@')[0]).trim() || 'Traveler',
      salt,
      passwordHash: hashPassword(password, salt),
      emailVerified: false,
    };

    this.store.usersByEmail.set(email, user);
    await this.issueAndSendVerification(user);

    return {
      ok: true,
      status: 201,
      data: {
        message: 'registered; please check your email to verify account',
        user: toPublicUser(user),
      },
    };
  }

  verifyEmail(rawToken: string): AuthServiceResult<{ message: string; user: PublicUser }> {
    const token = rawToken.trim();
    if (!token) {
      return { ok: false, status: 400, error: 'verification token is required' };
    }

    const tokenHash = hashToken(token);
    const record = this.store.verificationByHash.get(tokenHash);
    if (!record) {
      return { ok: false, status: 400, error: 'invalid or used verification token' };
    }

    this.store.verificationByHash.delete(tokenHash);

    if (record.expiresAt < Date.now()) {
      return { ok: false, status: 400, error: 'verification token expired' };
    }

    const user = this.store.usersByEmail.get(record.email);
    if (!user) {
      return { ok: false, status: 404, error: 'user not found' };
    }

    user.emailVerified = true;
    user.verifiedAt = new Date().toISOString();

    return {
      ok: true,
      status: 200,
      data: {
        message: 'email verified',
        user: toPublicUser(user),
      },
    };
  }

  async resendVerification(
    emailRaw: string
  ): Promise<AuthServiceResult<{ message: string }>> {
    const email = emailRaw.trim().toLowerCase();
    const user = this.store.usersByEmail.get(email);

    // ตอบข้อความกลาง ๆ เสมอเพื่อลดโอกาสเดาบัญชี (user enumeration)
    if (!user || user.emailVerified) {
      return {
        ok: true,
        status: 200,
        data: { message: 'if the account is pending verification, a new email has been sent' },
      };
    }

    await this.issueAndSendVerification(user);
    return {
      ok: true,
      status: 200,
      data: { message: 'if the account is pending verification, a new email has been sent' },
    };
  }

  private async issueAndSendVerification(user: UserRecord): Promise<void> {
    const rawToken = crypto.randomBytes(32).toString('base64url');
    const tokenHash = hashToken(rawToken);

    this.store.verificationByHash.set(tokenHash, {
      tokenHash,
      email: user.email,
      expiresAt: Date.now() + VERIFY_TTL_MINUTES * 60 * 1000,
    });

    const verifyUrl = `${APP_BASE_URL}/api/login/verify-email?token=${encodeURIComponent(rawToken)}`;
    await this.mailer.sendVerificationEmail({
      to: user.email,
      verifyUrl,
      expiresInMinutes: VERIFY_TTL_MINUTES,
    });
  }
}

export const registerService = new RegisterService();