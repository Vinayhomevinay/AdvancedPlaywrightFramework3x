import { test, expect } from '@fixtures/test-base'
import { credentials } from '@config/credentials'
import { createLogger } from '@utils/logger';
import { DataGenerator } from '@utils/DataGenerator';


const log = createLogger('e2e-checkout');
const FIRST_ITEM_ID = 'test-allthethings-tshirt-red';
test.describe('First end to end test file', () => {

    test.beforeEach('test login' ,async ({ loginPage }) => {
        log.info(`Step 1: logging in as ${credentials.standardUser}`);
        await loginPage.open();
        await loginPage.loginAs(credentials.standardUser, credentials.password);

    });

    test('checkout should be successfull', async ({
        page,
        inventoryPage,
        cartPage,
        checkoutStepOnePage,
        checkoutStepTwoPage,
        checkoutCompletePage, 
    }) => {
        const customer = DataGenerator.checkoutCustomer();
        await inventoryPage.Open();
        await inventoryPage.addToCart(FIRST_ITEM_ID);
        await cartPage.Open();
        expect(await cartPage.rowCount()).toBe(1);
        await cartPage.checkout();
        await checkoutStepOnePage.assertLoaded();
        await checkoutStepOnePage.fillGuest(customer);
        await checkoutStepOnePage.continue();
        await checkoutStepTwoPage.assertLoaded();
        await checkoutStepTwoPage.finish();
        await checkoutCompletePage.assertOrderComplete();


    })

});