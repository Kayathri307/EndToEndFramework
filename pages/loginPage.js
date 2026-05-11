import { WebElementUtil } from '../Util/WebElementUtil.js';
export class LoginPage {

    constructor(page) {

        this.page = page;
// Locators
        this.usernameInput =page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton =page.getByRole('button', { name: 'Login' });
        this.errorloginMessage =page.locator('.oxd-alert-content p');
        this.errorUsernameRequiredMessage =page.locator("(//span[text()='Required'])[1]");
        this.errorPasswordRequiredMessage =page.locator("(//span[text()='Required'])[2]");
      

    }

    // Actions

    async enterUsername(username) {
        //await page.getByPlaceholder('Username').fill(username);

        await WebElementUtil.enterText(this.usernameInput, username);

    }

    async enterPassword(password) {

        await WebElementUtil.enterText(this.passwordInput, password);
    }

    async clickLogin() {

        await WebElementUtil.clickElement(this.loginButton);
    }

    // Combined action for login

    async login(username,password){
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
    //invalid login error message
    async getErrorMessage(){
       return await WebElementUtil.getElementText(this.errorloginMessage);
    }

    //required field error messages
    async getUsernameErrorMessage(){
        return await WebElementUtil.getElementText(this.errorUsernameRequiredMessage);
    }
    async getPasswordErrorMessage(){
        return await WebElementUtil.getElementText(this.errorPasswordRequiredMessage);}

}
