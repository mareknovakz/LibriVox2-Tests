import { test, expect } from '@playwright/test';
import testData from './test_data.json';

test.describe('Regression Tests - API Functionality', () => {
    test('Should list users successfully', async ({ request }) => {
        const response = await request.get('/users');
        expect(response.ok()).toBeTruthy();
        const users = await response.json();
        expect(Array.isArray(users)).toBeTruthy();
    });

    test('Should list system processes with correct structure', async ({ request }) => {
        const response = await request.get('/system/processes');
        expect(response.ok()).toBeTruthy();
        const processes = await response.json();
        expect(Array.isArray(processes)).toBeTruthy();
        if (processes.length > 0) {
            expect(processes[0]).toHaveProperty('pid');
            expect(processes[0]).toHaveProperty('command');
        }
    });

    test('Sudo auth should reject invalid password', async ({ request }) => {
        const response = await request.post('/auth/sudo', {
            data: { password: testData.auth.invalidPassword }
        });
        // The endpoint throws 403 HttpException on wrong password
        expect(response.status()).toBe(403);
        const body = await response.json();
        expect(body).toHaveProperty('message', 'Access Denied');
    });

    test('Should list global settings successfully', async ({ request }) => {
        const response = await request.get('/settings');
        expect(response.ok()).toBeTruthy();
    });
});
