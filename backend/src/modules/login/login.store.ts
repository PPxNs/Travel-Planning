import type { UserRecord, VerificationTokenRecord } from './login.types.js';

export class LoginStore {
  readonly usersByEmail = new Map<string, UserRecord>();
  readonly verificationByHash = new Map<string, VerificationTokenRecord>();
  private sequence = 0;

  nextUserId(): string {
    return `u_${++this.sequence}`;
  }

  clear(): void {
    this.usersByEmail.clear();
    this.verificationByHash.clear();
    this.sequence = 0;
  }
}

export const loginStore = new LoginStore();