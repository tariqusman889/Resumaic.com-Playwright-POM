import { test, expect } from '@playwright/test';

test('Login with Invalid Email', async ({ page }) => {

  // Open Login Page
  await page.goto('https://app.resumaic.com/auth/signin');

  // Enter Invalid Email
  await page.getByRole('textbox', { name: 'Email Address' })
    .fill('invalidemail');

  // Enter Valid Password
  await page.getByRole('textbox', { name: 'Password' })
    .fill('Tariqusman8896@');

  // Select Remember Me
  await page.getByRole('checkbox', { name: 'Remember me' })
    .check();

  // Click Sign In
  await page.getByRole('button', { name: 'Sign In' })
    .click();

  // Verify validation/error message
  await expect(page.getByText(/invalid|valid email|email/i))
    .toBeVisible();

});