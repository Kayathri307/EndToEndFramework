import { WebElementUtil } from '../Util/WebElementUtil.js';
export class NavigationPage{
    constructor(page){

        this.page=page;
       this.adminLink = page.getByRole('link',{name :'Admin'});
        this.pimLink = page.getByRole('link',{name :'PIM'});
        this.leaveLink = page.getByRole('link',{name :'Leave'});
        this.timeLink = page.getByRole('link',{name :'Time'});
        this.recruitmentLink = page.getByRole('link',{name :'Recruitment'});
        this.myInfoLink = page.getByRole('link',{name :'My Info'});
        this.performanceLink = page.getByRole('link',{name :'Performance'});
        this.dashboardLink = page.getByRole('link',{name :'Dashboard'});
        this.directoryLink = page.getByRole('link',{name :'Directory'});
        this.maintenanceLink = page.getByRole('link',{name :'Maintenance'});
        this.buzzLink = page.getByRole('link',{name :'Buzz'});
    }
    async clickAdminLink(){
         await WebElementUtil.clickElement(this.adminLink);
    }
    // async clickPimLink(){
    //     await WebElementUtil.clickElement(this.pimLink);
    // }
}
