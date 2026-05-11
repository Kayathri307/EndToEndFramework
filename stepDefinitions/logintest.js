import { Given, When, Then} from '@cucumber/cucumber';
import {expect} from '@playwright/test';
import { config } from '../Util/ConfigReader.js';
import { WebElementUtil } from '../Util/WebElementUtil.js';
import { AssertionUtil } from '../Util/AssertionUtil.js';
import {logger} from '../Util/logger.js';
import {readJSON} from '../Util/jsonHelper.js';
const loginData = readJSON('./test_data/loginData.json');

Given('User launches OrganCrm application', async function () {
 await this.page.goto(config.baseURL);
});

When('User login with {string}', async function (credentialType) {
    //validlogin
     //logger
     logger.info(`Attempting to login with ${credentialType} credentials`);
    const {username,password} = loginData[credentialType];//{"username":"Admin","password":"admin123"}
    await this.loginPage.login(username,password);
});
Then('User should see result for {string}',async function(crendentialType){
    const userData = loginData[crendentialType];
    if(userData.expectedResult){
        await AssertionUtil.assertURL(this.page,config.baseURL+userData.expectedResult);
    }
    else if(crendentialType === 'invalidlogin'){
        await AssertionUtil.assertToContain(await this.loginPage.getErrorMessage(),
        userData.expectedResult);
    }
    else if(crendentialType === 'usernameRequired'){
        await AssertionUtil.assertToContain(await this.loginPage.getUsernameErrorMessage(),
    userData.expectedResult);
    }
    else if(crendentialType === 'passwordRequired')
    {
        await AssertionUtil.assertToContain(await this.loginPage.getPasswordErrorMessage(),
    userData.expectedResult);
    }
    else if(crendentialType === 'emptylogin'){
        await AssertionUtil.assertToContain(await this.loginPage.getUsernameErrorMessage(),
    loginData.usernameRequired.expectedResult);
        await AssertionUtil.assertToContain(await this.loginPage.getPasswordErrorMessage(),
    loginData.passwordRequired.expectedResult);
    }

});
// When('User enters valid username and password',async function () {
//    await this.loginPage.login(config.username,config.password);

// });
// Then('User should be able to login successfully',async function(){

//     await AssertionUtil.assertURL(this.page,'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

// });

// When('User enters invalid username and password',async function(){
// await this.loginPage.login('invalidUser','invalidPass');


// });
// Then('User should get invalid credential error',async function(){

//      await AssertionUtil.assertToContain(await this.loginPage.getErrorMessage(),'Invalid credentials');   
  
// });
