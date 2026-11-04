import {test,expect} from '@fixtures/test-base';
import { createLogger } from '@utils/logger';
import {credentials} from '@config/credentials';
import {visualStep} from '@utils/visualSteps'
import{DataGenerator} from '@utils/DataGenerator';
import { Inventorypage } from '@pages/InventoryPage';

const log = createLogger('e2e-checkout with visual steps');
const FIRST_ITEM_ID = 'test-allthethings-tshirt-red';

test.describe('End to End test of TTA cart Application',()=>{

test.beforeEach(async ({page,loginPage})=>{

    await visualStep(page,'Login Page: Log in as Standard User',async()=>{
            log.info(`Step 1: logging in as ${credentials.standardUser}`);
            await loginPage.open();
            await loginPage.loginAs(credentials.standardUser,credentials.password);
    });
     
});

test ('complete checkout page traversal',async({
    page,
    inventoryPage,
    cartPage,
    checkoutStepOnePage,
    checkoutStepTwoPage,
    checkoutCompletePage,
})=>{
    const customer = DataGenerator.checkoutCustomer();
    await visualStep(page,'Inventory page: add first item to cart',async()=>{
        const customer = DataGenerator.checkoutCustomer();
                await inventoryPage.Open();
                await inventoryPage.addToCart(FIRST_ITEM_ID);
    });

    await visualStep(page,'Cart Page:Verify 1 item in the cart',async()=>{
        await cartPage.Open();
        expect(await cartPage.rowCount()).toBe(1);
        
    });
    await visualStep(page,'check out step 1',async()=>{
        await cartPage.checkout();
        await checkoutStepOnePage.assertLoaded();
        await checkoutStepOnePage.fillGuest(customer);
    });

    await visualStep(page,'check out step 2:review the order',async()=>{
        await checkoutStepOnePage.continue();
        await checkoutStepTwoPage.assertLoaded();
    });

    await visualStep(page, 'Checkout complete: finish and verify confirmation', async () => {
            await checkoutStepTwoPage.finish();
            await checkoutCompletePage.assertOrderComplete();
        });

});


});