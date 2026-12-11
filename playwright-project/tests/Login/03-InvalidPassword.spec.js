import { test } from '@playwright/test';

test('Login with Invalid Password', async ({ page }) => {

  await page.goto('https://app.resumaic.com/auth/signin');

  await page.getByRole('textbox', { name: 'Email Address' })
    .fill('tariqusman8896@gmail.com');

  await page.getByRole('textbox', { name: 'Password' })
    .fill('WrongPassword123');

  await page.getByRole('checkbox', { name: 'Remember me' })
    .check();

  await page.getByRole('button', { name: 'Sign In' })
    .click();

});