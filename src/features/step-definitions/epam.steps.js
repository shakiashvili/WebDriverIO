const { Given, When, Then } = require("@wdio/cucumber-framework");
const { page } = require("../../po");

Given('I open the {string} page', async (pageName) => {
    await page(pageName).open();
});

Then('The page title should contain {string}', async (text) => {
    await expect(browser).toHaveTitle(expect.stringContaining(text));
});

Then('The main page heading should contain {string}', async (text) => {
    await expect(page('main').titleLocator).toHaveText(text, { containing: true });
});

Then('It should have {string} text on locator', async (text) => {
    await expect(page('about').titleLocator).toHaveText(text, { containing: true, ignoreCase: true });
});

When('I search for {string}', async (jobName) => {
    const careersPage = page('careers');
    await careersPage.searchLocator.click();
    await careersPage.searchInputLocator.setValue(jobName);
    await careersPage.acceptCookiesIfDisplayed();

    await careersPage.searchButtonLocator.click();
});

Then('I validate job results to contain {string}', async (jobName) => {
    const careersPage = page('careers');
    await careersPage.firstJobTitleLocator.waitForDisplayed({ timeout: 10000 });
    const jobTitles = await careersPage.jobTitlesLocator;

    expect(jobTitles.length).toBeGreaterThan(0);

    for (const jobTitle of jobTitles) {
        await expect(jobTitle).toHaveText(jobName, { containing: true, ignoreCase: true });
    }
});

Then('Actual Services should match:', async (dataTable) => {
    const actualServices = await page('services').serviceListItems();
    const expectedServices = dataTable.raw().flat();

    expect([...actualServices].sort()).toEqual([...expectedServices].sort());
});