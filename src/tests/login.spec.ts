import { test, expect } from '@fixtures/test-base'
import { credentials } from '@config/credentials'
import { createLogger } from '@utils/logger';
import { DataGenerator } from '@utils/DataGenerator';

test.describe('POM with Login Page Simple', () => {
    test('Login with valid credns', async ({ loginPage }) => {
       await loginPage.open();
        await loginPage.loginAs(credentials.standardUser, credentials.password);
    });
});