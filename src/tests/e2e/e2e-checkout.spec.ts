import { test, expect } from '@fixtures/test-base'
import { credentials } from '@config/credentials'
import { createLogger } from '@utils/logger';
import { DataGenerator } from '@utils/DataGenerator';
import { LoginPage } from '@pages/LoginPage';

const log = createLogger('e2e-checkout');
const FIRST_ITEM_ID = 'test-allthethings-tshirt-red';
test.describe('First end to end test file', () => {

    test.beforeEach('Have a login page', async ({ loginPage }) => {

        loginPage.open();
        loginPage.loginAs(credentials.username, credentials.password);

    });

    test('checkout should be successfull', async ({
        page,
        inventoryPage,
        cartPage,
        checkoutStepOnePage,
        checkoutStepTwoPage,
        checkoutCompletePage }) => {
        const customer = DataGenerator.checkoutCustomer();
        await inventoryPage.Open();
        await inventoryPage.addToCart(FIRST_ITEM_ID);
        await cartPage.Open();
        await checkoutStepOnePage.assertLoaded();
        await checkoutStepOnePage.fillGuest(customer);
        await checkoutStepOnePage.continue();
        await checkoutStepTwoPage.assertLoaded();
        await checkoutStepTwoPage.finish();
        await checkoutCompletePage.assertOrderComplete();


    })

});