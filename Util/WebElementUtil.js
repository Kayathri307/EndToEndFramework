export class WebElementUtil {

    static async clickElement(locator){
        try{
           await locator.waitFor({state:'visible'});
            await locator.click(); 
          }
        catch(error)
        {
           console.error(`Failed to click element: ${error.message}`); 
           throw error; }
    }

    static async enterText(locator,text){
        try{ 
            await locator.waitFor({state:'visible'});
             await locator.fill(text);
             }
        catch(error)
        { 
            console.error(`Failed to enter text: ${error.message}`);
             throw error; 
            }
    }

    static async getElementText(locator){
        try{ await locator.waitFor({state:'visible'}); return await locator.textContent(); }
        catch(error){ console.error(`Failed to get element text: ${error.message}`); throw error; }
    }

    static async hoverElement(locator){
        try{ await locator.waitFor({state:'visible'}); await locator.hover(); }
        catch(error){ console.error(`Failed to hover element: ${error.message}`); throw error; }
    }

    static async selectDropdownByValue(locator,value){
        try{ await locator.waitFor({state:'visible'}); await locator.selectOption({value:value}); }
        catch(error){ console.error(`Failed to select dropdown by value: ${error.message}`); throw error; }
    }

    static async selectDropdownByLabel(locator,label){
        try{ await locator.waitFor({state:'visible'}); await locator.selectOption({label:label}); }
        catch(error){ console.error(`Failed to select dropdown by label: ${error.message}`); throw error; }
    }

    static async selectDropdownByIndex(locator,index){
        try{ await locator.waitFor({state:'visible'}); await locator.selectOption({index:index}); }
        catch(error){ console.error(`Failed to select dropdown by index: ${error.message}`); throw error; }
    }

    static async clearText(locator){
        try{ await locator.waitFor({state:'visible'}); await locator.fill(''); }
        catch(error){ console.error(`Failed to clear text: ${error.message}`); throw error; }
    }

    static async doubleClick(locator){
        try{ await locator.waitFor({state:'visible'}); await locator.dblclick(); }
        catch(error){ console.error(`Failed to double click: ${error.message}`); throw error; }
    }

    static async rightClick(locator){
        try{ await locator.waitFor({state:'visible'}); await locator.click({button:'right'}); }
        catch(error){ console.error(`Failed to right click: ${error.message}`); throw error; }
    }

    static async pressKey(locator,key){
        try{ await locator.waitFor({state:'visible'}); await locator.press(key); }
        catch(error){ console.error(`Failed to press key: ${error.message}`); throw error; }
    }

    static async getElementAttribute(locator,attribute){
        try{ await locator.waitFor({state:'visible'}); return await locator.getAttribute(attribute); }
        catch(error){ console.error(`Failed to get attribute: ${error.message}`); throw error; }
    }

    static async jsClick(locator){
        try{ await locator.waitFor({state:'visible'}); await locator.evaluate(el => el.click()); }
        catch(error){ console.error(`Failed to perform JS click: ${error.message}`); throw error; }
    }

    static async selectCustomDropdown(dropdownLocator, optionText, page){
      try{
        await dropdownLocator.waitFor({state:'visible'});
        await dropdownLocator.click();
                    // Prefer role-based option selection to avoid ambiguous text matches
                    const optionLocator = page.getByRole('option', { name: optionText });
                    try {
                        await optionLocator.click();
                    } catch (e) {
                        // fallback to first exact text match if role-based selection fails
                        await page.getByText(optionText, { exact: true }).first().click();
                    }

      }
catch(e){
throw new Error(`Failed to select dropdown option: ${optionText} | Error: ${e.message}`);
}
    }
    static 
  }
