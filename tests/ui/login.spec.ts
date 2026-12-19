import { test, expect } from '@playwright/test';

test.describe('Account sign-in', () => {
  test('shows a successful sign-in message for valid credentials', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Email').fill('qa@example.com');
    await page.getByLabel('Password').fill('CorrectHorse1!');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('status')).toHaveText('Welcome back');
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Email').fill('wrong@example.com');
    await page.getByLabel('Password').fill('not-the-password');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('status')).toHaveText('Invalid email or password');
  });

  test('exposes accessible labels and a page title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Quality Demo');
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
  });
});
