import { test } from '@playwright/test';
import LoginPage from '../../pages/LoginPage';

test('Login to ResumAI', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    'tariqusman8896@gmail.com',
    'Tariq8896@'
  );

});