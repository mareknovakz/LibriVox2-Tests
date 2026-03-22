import { test, expect } from '@playwright/test';

const ESHOP_UI_URL = 'http://localhost:4000';

// Use serial mode since login test depends on register test
test.describe.serial('Eshop Authentication E2E', () => {
    // Generate a unique email every time the suite runs
    const testEmail = `testuser_${Date.now()}@example.com`;
    const testPassword = 'securepassword123';

    test('Should register a new user successfully', async ({ page }) => {
        await page.goto(`${ESHOP_UI_URL}/register`);

        // Ensure page is loaded
        await expect(page.locator('h1')).toContainText('Vytvořit účet');

        // Fill form
        await page.fill('input[type="email"]', testEmail);
        await page.fill('input[placeholder="Silné heslo (min. 6 znaků)"]', testPassword);
        await page.fill('input[placeholder="Znovu zadejte heslo"]', testPassword);

        // Accept terms
        await page.check('input#terms');

        // Submit
        await page.click('button[type="submit"]');

        // It should redirect to /login upon success
        await page.waitForURL('**/login', { timeout: 10000 });
        expect(page.url()).toContain('/login');
    });

    test('Should login the user and redirect to home', async ({ page }) => {
        await page.goto(`${ESHOP_UI_URL}/login`);

        // Ensure page is loaded
        await expect(page.locator('h1')).toContainText('Vítejte zpět');

        // Fill form
        await page.fill('input[type="email"]', testEmail);
        await page.fill('input[type="password"]', testPassword);

        // Submit
        await page.click('button[type="submit"]');

        // It should redirect to root / upon success
        await page.waitForURL(ESHOP_UI_URL + '/', { timeout: 10000 });
        expect(page.url()).toBe(ESHOP_UI_URL + '/');
    });
});
