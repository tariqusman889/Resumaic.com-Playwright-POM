import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/LoginPage';

test('01-DashboardLoad', async ({ page }) => {

  // ---- Login ----
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    'tariqusman8896@gmail.com',
    'Tariq8896@'
  );

  // Verify exact URL
  await expect(page).toHaveURL('https://app.resumaic.com/dashboard/persona');
  
  // Also verify page title or heading
  await expect(page.getByText('Create Personas')).toBeVisible();
});