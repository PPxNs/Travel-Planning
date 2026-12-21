import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { LoginService } from './login.service.js';
import { LoginStore } from './login.store.js';
import type { MailerService, VerificationEmailPayload } from './mailer.service.js';
import { RegisterService } from './register.service.js';
import { verifyAuthToken } from './token.util.js';

describe('register + email verification + login', () => {
  let store: LoginStore;
  let sentEmails: VerificationEmailPayload[];
  let mailer: MailerService;
  let registerService: RegisterService;
  let loginService: LoginService;

  beforeEach(() => {
    store = new LoginStore();
    sentEmails = [];
    mailer = {
      sendVerificationEmail(payload) {
        sentEmails.push(payload);
      },
    };
    registerService = new RegisterService(store, mailer);
    loginService = new LoginService(store);
  });

  it('blocks login until email is verified, then allows login', async () => {
    const reg = await registerService.register('Alice@Example.com', 'password123', 'Alice');
    assert.equal(reg.ok, true);
    assert.equal(sentEmails.length, 1);

    const beforeVerify = loginService.login('alice@example.com', 'password123');
    assert.equal(beforeVerify.ok, false);
    if (!beforeVerify.ok) {
      assert.equal(beforeVerify.status, 403);
      assert.equal(beforeVerify.error, 'email not verified');
    }

    const token = new URL(sentEmails[0].verifyUrl).searchParams.get('token') ?? '';
    const verified = registerService.verifyEmail(token);
    assert.equal(verified.ok, true);

    // ใช้ token ซ้ำต้องไม่ได้
    const reuse = registerService.verifyEmail(token);
    assert.equal(reuse.ok, false);

    const afterVerify = loginService.login('alice@example.com', 'password123');
    assert.equal(afterVerify.ok, true);
    if (afterVerify.ok) {
      assert.equal(afterVerify.status, 200);
      const payload = verifyAuthToken(afterVerify.data.token);
      assert.ok(payload);
      assert.equal(payload.email, 'alice@example.com');
    }
  });

  it('rejects duplicate email registration with 409', async () => {
    await registerService.register('bob@example.com', 'password123');
    const dup = await registerService.register('BOB@example.com', 'password123');
    assert.equal(dup.ok, false);
    if (!dup.ok) assert.equal(dup.status, 409);
  });
});