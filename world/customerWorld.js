import { setWorldConstructor }from '@cucumber/cucumber';
import { LoginPage } from '../pages/loginPage.js';
import { NavigationPage } from '../pages/navigationPage.js';
import { AdminPage } from '../pages/adminPage.js';
export class CustomWorld {
constructor()
{
       this.page = null;
        this.browser = null;
        this.context = null;
     this.loginPage = null;
     this.navigationPage = null;
     this.adminPage = null;

    }
    initializePages(){

        this.loginPage = new LoginPage(this.page);
        this.navigationPage = new NavigationPage(this.page);
        this.adminPage = new AdminPage(this.page);

    }
   
    

}

setWorldConstructor(CustomWorld);