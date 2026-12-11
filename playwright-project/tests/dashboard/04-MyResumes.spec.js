import { test, expect } from '@playwright/test';

test('RESUME-001 - Create Resume with Persona', async ({ page }) => {

    // 1. Login
    await page.goto('https://app.resumaic.com/auth/signin');
    await page.getByRole('textbox', { name: 'Email Address' })
        .fill('tariqusman8896@gmail.com');
    await page.getByRole('textbox', { name: 'Password' })
        .fill('Tariq8896@');
    await page.getByRole('button', { name: 'Sign In' }).click();

    await expect(page).toHaveURL(/dashboard/);

    // 2. Navigate to Resumes module
    await page.getByRole('button', { name: 'Resumes AI' }).click();

    // 3. Open Create Resume dialog
    await page.getByRole('button', { name: 'Create Resume' }).click();

    // 3a. "Choose Resume Type" dialog appears — select General Resume
    await expect(
        page.getByRole('heading', { name: 'Choose Resume Type' })
    ).toBeVisible();
    await page.getByText('General Resume', { exact: true }).click();

    // 4. CV Title field appears
    const cvTitleField = page.getByRole('textbox', { name: 'CV Title *' });
    await expect(cvTitleField).toBeVisible();
    await cvTitleField.fill('SQA');

    // 5. Select Persona from dropdown
    await page.locator('#react-select-2-input').click();
    await page.getByRole('option', { name: 'TARIQ (QA)' }).click();

    // 6. Hide chat widget so it doesn't block clicks on later buttons
    await page.addStyleTag({
        content: `
            iframe[id^="ctojs9k0oq"], 
            div[id^="ief9pnae"], 
            #tawkchat-container {
                display: none !important;
            }
        `
    });

     // 7. Proceed to template selection (first "Create CV" — inside Choose Resume Type flow)
    await page.getByRole('button', { name: 'Create CV' }).click();

    // 8. Select template
    await page.getByRole('img', { name: 'Modern Professional' }).click();

    // 9. Final Create CV (plain page button, not inside a dialog)
    await page.getByRole('button', { name: 'Create CV' }).last().click();

    // 10. Verify redirect to CV editor
    await expect(page).toHaveURL(/\/create-cv\?templateId=modern&cvId=\d+/);
});