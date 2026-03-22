import { test, expect } from '@playwright/test';

const ESHOP_API_URL = 'http://localhost:4001';
const ESHOP_UI_URL = 'http://localhost:4000';

test.describe('Eshop End-to-End & Security Tests', () => {

    test('Should reject Mass Assignment attack on product sync', async ({ request }) => {
        // Attempting to send a payload with an unexpected/malicious field
        const maliciousPayload = {
            id: '550e8400-e29b-41d4-a716-4466554400', // Invalid UUID should also be caught
            title: 'Hacked Book',
            author: 'Attacker',
            description: 'This shouldn\'t work',
            isbn: '123-123-123',
            price: 15,
            isAdmin: true, // Malicious field
        };

        const response = await request.post(`${ESHOP_API_URL}/products/sync`, {
            data: maliciousPayload,
        });

        // The ValidationPipe with whitelist: true should block this or strip it.
        // Also the UUID is invalid so it should throw a 400 Bad Request.
        expect(response.status()).toBe(400);

        const responseBody = await response.json();
        expect(responseBody.message).toContain('id must be a UUID');
    });

    test('Should successfully sync a valid product', async ({ request }) => {
        const validPayload = {
            id: '550e8400-e29b-41d4-a716-446655440000',
            title: 'Automated Testing Guide',
            author: 'QA Engineer',
            description: 'A great book about testing.',
            isbn: '987-654-321',
            price: 29.99,
            tags: ['testing', 'playwright', 'automation']
        };

        const response = await request.post(`${ESHOP_API_URL}/products/sync`, {
            data: validPayload,
        });

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(201);
    });

    test('Eshop Frontend should be accessible', async ({ page }) => {
        // Since frontend is built via 'npm run dev' locally within the container, we can hit it on port 4000
        await page.goto(ESHOP_UI_URL);

        // Wait for a main element or check title
        await expect(page).toHaveTitle(/Create Next App/);
    });
});
