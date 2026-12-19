import { test, expect } from '@playwright/test';

test.describe('Users API', () => {

  test('health endpoint returns a healthy status', async ({ request }) => {
    const response = await request.get('/api/health');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();

    expect(body).toEqual({ status: 'ok' });
  });

  test('returns the requested user with a valid schema', async ({ request }) => {
    const response = await request.get('/api/users/1');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = await response.json();

    expect(body).toEqual({
      id: 1,
      name: 'Alex Morgan',
      role: 'QA Engineer'
    });

    expect(typeof body.id).toBe('number');
    expect(typeof body.name).toBe('string');
    expect(typeof body.role).toBe('string');
  });

  const invalidUserIds = ['999', '0', 'abc'];

  for (const userId of invalidUserIds) {
    test(`returns 404 for invalid user ID: ${userId}`, async ({ request }) => {
      const response = await request.get(`/api/users/${userId}`);

      expect(response.status()).toBe(404);
      expect(response.headers()['content-type']).toContain('application/json');

      expect(await response.json()).toEqual({
        error: 'User not found'
      });
    });
  }

  test('returns 404 for an unknown API endpoint', async ({ request }) => {
    const response = await request.get('/api/unknown');

    expect(response.status()).toBe(404);
    expect(response.headers()['content-type']).toContain('application/json');

    expect(await response.json()).toEqual({
      error: 'Endpoint not found'
    });
  });
});