import { test, expect } from '@playwright/test';

test.describe('Users API', () => {
  test('health endpoint returns a healthy status', async ({ request }) => {
    const response = await request.get('/api/health');
    expect(response.status()).toBe(200);
    await expect(response).toBeOK();
    expect(await response.json()).toEqual({ status: 'ok' });
  });

  test('returns the requested user schema', async ({ request }) => {
    const response = await request.get('/api/users/1');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ id: 1, name: 'Alex Morgan', role: 'QA Engineer' });
    expect(typeof body.id).toBe('number');
  });

  test('returns 404 for a missing user', async ({ request }) => {
    const response = await request.get('/api/users/999');
    expect(response.status()).toBe(404);
    expect(await response.json()).toEqual({ error: 'User not found' });
  });
});
