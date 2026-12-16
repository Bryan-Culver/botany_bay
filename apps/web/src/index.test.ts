import { expect, it } from 'vitest';

import worker from './index';

const get = (path: string, method = 'GET') =>
  worker.fetch(new Request(`https://example.test${path}`, { method }));

it('serves the home page', async () => {
  const response = get('/');
  expect(response.status).toBe(200);
  expect(await response.text()).toContain('A great place to grow yourself.');
});

it('gives every unknown address the same response', async () => {
  const [a, b] = [get('/g/one'), get('/g/two')];
  expect([a.status, b.status]).toEqual([404, 404]);
  expect(await a.text()).toBe(await b.text());
});

it('is read-only', () => {
  expect(get('/', 'POST').status).toBe(405);
});
