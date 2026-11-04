import { test as base, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { Inventorypage } from '@pages/InventoryPage';
import { Cartpage } from '@pages/CartPage';
import { CheckoutStepOnePage } from '@pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '@pages/CheckoutStepTwoPage';
import { CheckoutCompletePage } from '@pages/CheckoutCompletePage';
import { ItemDetailPage } from '@pages/ItemDetailPage';
import LoginTestdata from '@testdata/logintestdata.json'

type LoginRecord = {
    username: string,
    password: string
};

export type InvalidLoginState = {
    loginPage: LoginPage;
    username: string;
};


const users = LoginTestdata as LoginRecord[];
const validUser = users.find(({ username }) => username === 'standard_user');
const invalidUser = users.find(({ username }) => username === 'locked_out_user');

if (!validUser || !invalidUser) {
    throw new Error('Required standard_user and locked_out_user test data is missing');
}

export type TestFixture = {

    loginPage: LoginPage;
    inventoryPage: Inventorypage;
    cartPage: Cartpage;
    checkoutCompletePage: CheckoutCompletePage;
    checkoutStepOnePage: CheckoutStepOnePage;
    checkoutStepTwoPage: CheckoutStepTwoPage;
    itemDetailPage: ItemDetailPage;
    // Ready-to-use application states
    validlogin:LoginPage;
    invalidlogin:InvalidLoginState;
    
};


export const test = base.extend<TestFixture>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new Inventorypage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new Cartpage(page));
    },
    checkoutStepOnePage: async ({ page }, use) => {
        await use(new CheckoutStepOnePage(page));
    },
    checkoutStepTwoPage: async ({ page }, use) => {
        await use(new CheckoutStepTwoPage(page));
    },
    checkoutCompletePage: async ({ page }, use) => {
        await use(new CheckoutCompletePage(page));
    }, 
    //Use the application states
     validlogin: async ({ loginPage }, use) => {    
        await loginPage.open();
        await loginPage.loginAs(validUser.username,validUser.password);
        await loginPage.waitForLoginButtonHidden();
        await use(loginPage);
    },
    invalidlogin:async({page,loginPage},use)=>{
        await  loginPage.open();
        await  loginPage.loginAs(invalidUser.username,invalidUser.password);
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await use({ loginPage, username: invalidUser.username });
    }


})

export {expect};








