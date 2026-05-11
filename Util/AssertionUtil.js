import {expect} from '@playwright/test';

export class AssertionUtil{

static async assertURL(page,expectedURL){
    await expect(page).toHaveURL(expectedURL);  
}
static async assertHaveText(locator,expectedText){
    await expect(locator).toHaveText(expectedText);
}
static async assertVisible(locator){
    await expect(locator).toBeVisible();    
}
static async assertContainText(actualText,expectedText){
    await expect(actualText).toContainText(expectedText);  
}
static async assertElementCount(locator,expectedCount){
    await expect(locator).toHaveCount(expectedCount);   }
static async assertAttribute(locator,attributeName,expectedValue){
    await expect(locator).toHaveAttribute(attributeName,expectedValue);
}

static async assertToContain(actualText,expectedText){
    await expect(actualText).toContain(expectedText);
}


}