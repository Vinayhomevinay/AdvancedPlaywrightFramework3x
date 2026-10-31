import {  Locator, Page,expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class Inventorypage extends BasePage{
    static readonly PATH = '/playwright/ttacart/index.html';

     // Page Locators
    private readonly title: Locator;
    private readonly firstItemName: Locator;
    private readonly firstItemAddToCart: Locator;
    private readonly cartLink: Locator;

  constructor(page: Page,scope:string) {
      super(page,'Inventory Page');
      this.title=page.locator('[data-test="title"]');
      this.firstItemName = page.locator('[data-test="inventory-item-name"]').first();
      this.firstItemAddToCart = page.getByRole('button', { name: 'Add to cart' }).first();
      this.cartLink=page.locator('[data-test="shopping-cart-link"]');
  }

        async goto() {
           await this.page.goto('https://app.thetestingacademy.com/playwright/ttacart/inventory');
          }
        
      async Open():Promise<void>{
        this.log.info('Open the inventory page');
        this.page.goto(Inventorypage.PATH);

      }    


  /** Adds the first product and returns its name, so the test can assert on it. */
  async addFirstItemToCart(): Promise<string> {
    const name = (await this.firstItemName.innerText()).trim();
    await this.firstItemAddToCart.click();
    return name;
  }

  async openCart() {
    await this.cartLink.click();
  }
}
