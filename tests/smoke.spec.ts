import { test, expect } from '@playwright/test';
import testData from './test_data.json';

test.describe('Smoke Tests - Health Checks', () => {
    test('API should return Control Panel info on root endpoint', async ({ request }) => {
        const response = await request.get('/');
        expect(response.ok()).toBeTruthy();

        const body = await response.json();
        expect(body).toHaveProperty('message', 'Control Panel API');
        expect(body).toHaveProperty('version');
    });

    test('API status endpoint should be online', async ({ request }) => {
        const response = await request.get('/status');
        expect(response.ok()).toBeTruthy();

        const body = await response.json();
        expect(body).toHaveProperty('status', 'online');
    });
});
