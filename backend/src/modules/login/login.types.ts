export interface UserRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  salt: string;
  emailVerified: boolean;
  verifiedAt?: string;
}

export interface VerificationTokenRecord {
  tokenHash: string;
  email: string;
  expiresAt: number; // epoch ms
}

export interface LoginTokenPayload {
  sub: string;
  email: string;
  exp: number;
}

export interface PublicUser {
  id: string;
  email: string;
  name: string;
  emailVerified: boolean;
}

export type AuthServiceResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; error: string };