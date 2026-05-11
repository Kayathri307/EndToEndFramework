import { WebElementUtil } from '../Util/WebElementUtil.js';

export class AdminPage{
    constructor(page){
        this.page=page;
        this.userManagementLink =page.locator("//span[normalize-space()='User Management']");
        this.userName = page.locator( "//label[normalize-space()='Username']/following::input[1]");
        this.userRoleDropdown = page.locator("//label[normalize-space()='User Role']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text-input')]");
        this.statusDropdown = page.locator("//label[normalize-space()='Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text-input')]");
        this.employeeName = page.getByPlaceholder("Type for hints...");
        this.searchButton = page.getByRole('button',{name :'Search'});
        this.resetButton = page.getByRole('button',{name :'Reset'});
        this.addButton = page.getByRole('button',{name :'Add'});
        this.deleteButton = page.getByRole('button',{name :'Delete'});
        this.editButton = page.getByRole('button',{name :'Edit'});
    }
    async userNameInput(username){
        await WebElementUtil.enterText(this.userName,username);
    }
    async selectUserRole(role){
        await WebElementUtil.selectCustomDropdown(this.userRoleDropdown, role, this.page);
    }   
      async enterEmployeeName(employeeName){
        await WebElementUtil.enterText(this.employeeName,employeeName);
    }  
    async selectStatus(status){
        await WebElementUtil.selectCustomDropdown(this.searchButton,status,this.page);
    }
  
    async clickSearch(){
        await WebElementUtil.clickElement(this.searchButton);
    }
    async clickReset(){
        await WebElementUtil.clickElement(this.resetButton);
    }
    async clickAdd(){
        await WebElementUtil.clickElement(this.addButton);
    }
    async clickDelete(){
        await WebElementUtil.clickElement(this.deleteButton);
    }
    async clickEdit(){
        await WebElementUtil.clickElement(this.editButton);
    }
}