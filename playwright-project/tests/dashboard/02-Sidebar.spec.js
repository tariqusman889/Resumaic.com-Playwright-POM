import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.resumaic.com/auth/signin');
  await page.waitForTimeout(1500);

  // Email field
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('textbox', { name: 'Email Address' }).fill('tariqusman8896@gmail.com');
  await page.waitForTimeout(500);

  // Password field
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.waitForTimeout(500);
  await page.getByRole('textbox', { name: 'Password' }).fill('Tariq8896@');
  await page.waitForTimeout(500);

  // Sign In
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForTimeout(2000);

  // Dashboard actions
  await page.getByRole('button', { name: 'Resumes AI' }).click();
  await page.waitForTimeout(1500);

  await page.getByRole('button', { name: 'Cover Letters AI' }).click();
  await page.waitForTimeout(1500);

  await page.getByRole('button', { name: 'ATS Checker Pro' }).click();
  await page.waitForTimeout(1500);

  // Profile Card button (exact span text match)
  await page.locator('span.font-semibold', { hasText: 'Profile Card' }).click();
  await page.waitForTimeout(1500);

  // My Card text (exact span text match)
  await page.locator('span.font-medium', { hasText: 'My Card' }).click();
  await page.waitForTimeout(1500);

  await page.getByRole('link', { name: 'Analytics' }).click();
  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'Dark Mode' }).click();
  await page.waitForTimeout(1500);
});