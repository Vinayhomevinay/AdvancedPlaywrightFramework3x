// Login
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';



export class LoginPage extends BasePage{

    static readonly PATH = '/playwright/ttacart/index.html';

    // Page Locators
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly errorBox:Locator;
    private readonly logincredentialsHint:Locator;


    constructor(page: Page) {
        super(page,'LoginPage');
        this.usernameInput = page.getByRole("textbox", { name: "Username" });
        this.passwordInput = page.getByRole("textbox", { name: "Password" })
        // TTACart uses data-test, not Playwright's default data-testid.
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorBox=page.locator('[data-test="error"]');
        this.logincredentialsHint = page.locator('[data-test="login-credentials"]');
    }


        async Open():Promise<void>{
            this.log.info('Opening the page');
            this.page.goto(LoginPage.PATH);
        }

    async loginAs(username: string, password: string):Promise<void> {
        this.log.info('login as ${username}');
        await this.el.fill(this.usernameInput,username);
        await this.el.fill(this.passwordInput,password);
        await this.el.click(this.loginButton);
        
         await expect.poll(async () => (
            this.page.url().includes('/inventory') || await this.errorBox.isVisible()
        )).toBe(true);
    }

     async waitForLoginButtonHidden(): Promise<void> {
        await this.el.waitForHidden(this.loginButton);
    }

    async expectErrorContains(text: string): Promise<void> {
        await expect(this.errorBox).toBeVisible();
        await expect(this.errorBox).toContainText(text);
    }    

    }







