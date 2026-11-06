import { test, expect } from '@playwright/test';
import { logger } from '@utils/logger';




test('basic ping test', async ({ request }) => {
    process.env.TTA_ENV = 'api';
    const URLBase = process.env.API_BASE_URL;
    console.log(URLBase);

const responseData = await request.get(`${URLBase}/ping`);
console.log(responseData);
expect(responseData.status()).toBe(201);



});