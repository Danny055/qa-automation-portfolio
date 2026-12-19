import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Account sign-in', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('shows a successful sign-in message for valid credentials', async () => {
    await loginPage.signIn('qa@example.com', 'CorrectHorse1!');
    await loginPage.expectStatus('Welcome back');
  });

  test('shows an error for invalid credentials', async () => {
    await loginPage.signIn('wrong@example.com', 'not-the-password');
    await loginPage.expectStatus('Invalid email or password');
  });

  test('exposes accessible labels and a page title', async () => {
    await loginPage.expectLoginPageVisible();
  });
});