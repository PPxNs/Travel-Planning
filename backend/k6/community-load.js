import http from 'k6/http';
import { check, group, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000/api/community';

export const options = {
  scenarios: {
    smoke_and_load: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '10s', target: 10 },
        { duration: '20s', target: 30 },
        { duration: '10s', target: 0 },
      ],
      gracefulRampDown: '5s',
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  const postId = `p_${__VU % 5}`;
  const userId = `u_${__VU}_${__ITER}`;
  const jsonHeaders = { headers: { 'Content-Type': 'application/json' } };

  group('toggle endpoints', () => {
    const likeRes = http.post(
      `${BASE_URL}/posts/${postId}/likes`,
      JSON.stringify({ userId }),
      jsonHeaders
    );
    check(likeRes, {
      'likes 200': (r) => r.status === 200,
      'likes active bool': (r) => typeof r.json('active') === 'boolean',
    });

    const repostRes = http.post(
      `${BASE_URL}/posts/${postId}/reposts`,
      JSON.stringify({ userId }),
      jsonHeaders
    );
    check(repostRes, {
      'reposts 200': (r) => r.status === 200,
    });

    const bookmarkRes = http.post(
      `${BASE_URL}/posts/${postId}/bookmarks`,
      JSON.stringify({ userId }),
      jsonHeaders
    );
    check(bookmarkRes, {
      'bookmarks 200': (r) => r.status === 200,
    });
  });

  group('create endpoints', () => {
    const commentRes = http.post(
      `${BASE_URL}/posts/${postId}/comments`,
      JSON.stringify({ userId, text: `comment ${__ITER}` }),
      jsonHeaders
    );
    check(commentRes, {
      'comments 201': (r) => r.status === 201,
    });

    const shareRes = http.post(
      `${BASE_URL}/posts/${postId}/shares`,
      JSON.stringify({ userId, channel: 'line' }),
      jsonHeaders
    );
    check(shareRes, {
      'shares 201': (r) => r.status === 201,
    });
  });

  group('read summary endpoints', () => {
    const res = http.batch([
      ['GET', `${BASE_URL}/posts/${postId}/likes?userId=${userId}`],
      ['GET', `${BASE_URL}/posts/${postId}/reposts?userId=${userId}`],
      ['GET', `${BASE_URL}/posts/${postId}/bookmarks?userId=${userId}`],
      ['GET', `${BASE_URL}/posts/${postId}/comments`],
      ['GET', `${BASE_URL}/posts/${postId}/shares`],
    ]);

    check(res[0], { 'GET likes 200': (r) => r.status === 200 });
    check(res[1], { 'GET reposts 200': (r) => r.status === 200 });
    check(res[2], { 'GET bookmarks 200': (r) => r.status === 200 });
    check(res[3], { 'GET comments 200': (r) => r.status === 200 });
    check(res[4], { 'GET shares 200': (r) => r.status === 200 });
  });

  group('validation 400 checks', () => {
    const badLike = http.post(
      `${BASE_URL}/posts/${postId}/likes`,
      JSON.stringify({}),
      {
        ...jsonHeaders,
        responseCallback: http.expectedStatuses(400),
      }
    );
    check(badLike, { 'likes 400': (r) => r.status === 400 });

    const badComment = http.post(
      `${BASE_URL}/posts/${postId}/comments`,
      JSON.stringify({ userId, text: '   ' }),
      {
        ...jsonHeaders,
        responseCallback: http.expectedStatuses(400),
      }
    );
    check(badComment, { 'comments 400': (r) => r.status === 400 });
  });

  sleep(0.5);
}