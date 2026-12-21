import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const VERIFY_ENDPOINT = __ENV.VERIFY_ENDPOINT || ''; // ตัวเลือก: เช่น http://localhost:3000/api/login/verify-email

export const options = {
  vus: Number(__ENV.VUS || 5),
  duration: __ENV.DURATION || '15s',
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1500'], // scryptSync ตั้งใจให้หนักระดับหนึ่ง ปรับเกณฑ์ตามเครื่องได้
  },
};

export default function () {
  const unique = `${__VU}_${__ITER}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const email = `load_${unique}@example.com`;
  const password = 'Password123!';

  // 1. สมัครสมาชิก (ควรได้ 201)
  const regRes = http.post(
    `${BASE_URL}/api/login/register`,
    JSON.stringify({ email, password, name: 'LoadTester' }),
    {
      headers: { 'Content-Type': 'application/json' },
      responseCallback: http.expectedStatuses(201),
    }
  );

  check(regRes, {
    'register status is 201': (r) => r.status === 201,
  });

  // 2. ลอง login ก่อนยืนยันอีเมล (ควรได้ 403)
  const preLoginRes = http.post(
    `${BASE_URL}/api/login/login`,
    JSON.stringify({ email, password }),
    {
      headers: { 'Content-Type': 'application/json' },
      responseCallback: http.expectedStatuses(403),
    }
  );

  check(preLoginRes, {
    'login before verify is 403': (r) => r.status === 403,
  });

  // 3. ทดสอบ resend verification (ควรได้ 200)
  const resendRes = http.post(
    `${BASE_URL}/api/login/resend-verification`,
    JSON.stringify({ email }),
    {
      headers: { 'Content-Type': 'application/json' },
      responseCallback: http.expectedStatuses(200),
    }
  );

  check(resendRes, {
    'resend verification is 200': (r) => r.status === 200,
  });

  // 4. ถ้ามี dev/test hook สำหรับ verify-email ค่อยยิงต่อเพื่อตรวจ login 200 + /me
  if (VERIFY_ENDPOINT) {
    const verifyRes = http.get(`${VERIFY_ENDPOINT}?email=${encodeURIComponent(email)}`, {
      responseCallback: http.expectedStatuses(200),
    });
    if (verifyRes.status === 200) {
      const loginRes = http.post(
        `${BASE_URL}/api/login/login`,
        JSON.stringify({ email, password }),
        {
          headers: { 'Content-Type': 'application/json' },
          responseCallback: http.expectedStatuses(200),
        }
      );

      const okLogin = check(loginRes, {
        'login after verify is 200': (r) => r.status === 200,
        'login returns token': (r) => Boolean(r.json('token')),
      });

      if (okLogin) {
        const token = loginRes.json('token');
        const meRes = http.get(`${BASE_URL}/api/login/me`, {
          headers: { Authorization: `Bearer ${token}` },
          responseCallback: http.expectedStatuses(200),
        });
        check(meRes, {
          'me returns 200': (r) => r.status === 200,
        });
      }
    }
  }

  // 5. ตรวจว่า /me ปฏิเสธคำขอที่ไม่มี token (401)
  const unauthRes = http.get(`${BASE_URL}/api/login/me`, {
    responseCallback: http.expectedStatuses(401),
  });
  check(unauthRes, {
    'me without token is 401': (r) => r.status === 401,
  });

  sleep(0.5);
}