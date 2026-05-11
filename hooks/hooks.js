import { Before, After, BeforeAll, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';

let browser;

setDefaultTimeout(60 * 1000);
//BeforeAll hook to launch the browser before all scenarios
BeforeAll(async function () {

    browser = await chromium.launch({ headless: false });

});
//Before hook to create a new browser context and page for each scenario and 
//initialize page objects and values in the world.
Before(async function (scenario) {

    this.scenario = scenario;

    console.log(`Starting Scenario: ${scenario.pickle?.name || 'unknown'}`);

    this.context = await browser.newContext({
        recordVideo: { dir: 'videos/' }
    });

    this.page = await this.context.newPage();

    await this.context.tracing.start({
        screenshots: true,
        snapshots: true
    });

    this.initializePages();

});
//After hook to capture screenshot and stop tracing if scenario fails, 
// and close the context after each scenario.
//try-catch blocks are used to handle any errors that may occur during tracing stop or 
// context close, ensuring that the test suite continues to run smoothly even if there 
// are issues in these steps.
After(async function (scenario) {

    console.log(`Finished Scenario: ${scenario?.pickle?.name || 'unknown'} 
        with status: ${scenario?.result?.status || 'unknown'}`);

    try {

        if (this.scenario?.result?.status === 'FAILED') {

            const screenshot = await this.page.screenshot({
                path: `screenshots/${Date.now()}.png`
            });

            this.attach(screenshot, 'image/png');
// Stop tracing and save the trace file for failed scenarios to help with debugging
            await this.context.tracing.stop({
                path: `traces/${Date.now()}.zip`
            });

        }// If the scenario passed, we can still stop tracing to free up resources,
        //  but we won't save the trace file.
         else {

            await this.context.tracing.stop();

        }

    } catch (e) {

        console.warn('Tracing stop failed:', e.message || e);

    }
    // Ensure context is closed even if tracing stop fails

    try {

        await this.context.close();

    } catch (e) {

        console.warn('Context close failed:', e.message || e);

    }

});//AfterAll hook to close the browser after all scenarios have completed

AfterAll(async function () {

    await browser.close();

});