import { Given,When,Then} from "@cucumber/cucumber";
import { config } from '../Util/ConfigReader.js';
import { AssertionUtil } from '../Util/AssertionUtil.js';

Given('User is logged into OrangeHRM',async function(){
 
    await this.page.goto(config.baseURL);
    await this.loginPage.login(config.username,config.password);
    
});
When('User navigates to Admin page',async function(){
 await this.navigationPage.clickAdminLink();
});
Then('User adds a new employee',async function(){
   //await this.page.waitForTimeout(50000);
   await AssertionUtil.assertVisible(this.adminPage.userManagementLink);
    await this.adminPage.userNameInput('newuser');
     await this.adminPage.selectUserRole('ESS');
    await this.adminPage.enterEmployeeName('John');
    await this.adminPage.selectStatus('Enabled');
    await this.adminPage.clickSearch();
    await this.adminPage.clickAdd();
    //assertion for add user form can be added here

});
Then('Newly added employee should appear in user list',async function(){
    // await AssertionUtil.assertContainText(this.adminPage.userName,'newuser');
});
