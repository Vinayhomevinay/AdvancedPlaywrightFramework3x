import {test,expect} from '@fixtures/test-base';
import {visualStep} from '@utils/visualSteps'
import{DataGenerator} from '@utils/DataGenerator';


const FIRST_ITEM_ID = 'test-allthethings-tshirt-red';

test.describe('End to End test of TTA cart Application',()=>{

test ('complete checkout page traversal',async({
    page,
    validlogin,
    inventoryPage,
    cartPage,
    checkoutStepOnePage,
    checkoutStepTwoPage,
    checkoutCompletePage,
})=>{
    const customer = DataGenerator.checkoutCustomer();
    void validlogin;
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