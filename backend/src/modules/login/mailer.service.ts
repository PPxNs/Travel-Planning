export interface VerificationEmailPayload {
  to: string;
  verifyUrl: string;
  expiresInMinutes: number;
}

export interface MailerService {
  sendVerificationEmail(payload: VerificationEmailPayload): Promise<void> | void;
}

export class ConsoleMailerService implements MailerService {
  sendVerificationEmail(payload: VerificationEmailPayload): void {
    console.log(
      `[mailer] Verification email -> ${payload.to} (${payload.expiresInMinutes}m): ${payload.verifyUrl}`
    );
  }
}

export const mailerService: MailerService = new ConsoleMailerService();