const { mainPage, aboutPage, careersPage, servicesPage } = require('../po');
const data = require('./data/test-data.json');

describe('Main page', () => {
    before(async () => {
        await mainPage.open();
    });
    it('should have the correct title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('EPAM'));
    });
    it('should have correctly opened webpage', async () => {
        await expect(mainPage.titleLocator).toHaveText(data.testData.MainPage.text, { containing: true });
    });
});

describe('Careers page', () => {
    before(async () => {
        await careersPage.open();
    });

    it('should have the correct title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('Careers'));
    });

    it('Should find specific jobs', async () => {
        const jobName = data.testData.CareersPage.text;

        await careersPage.searchLocator.click();
        await careersPage.searchInputLocator.setValue(jobName);
        await careersPage.searchButtonLocator.click();

        await careersPage.firstJobTitleLocator.waitForDisplayed({ timeout: 5000 });
        const jobTitles = await careersPage.jobTitlesLocator;

        expect(jobTitles.length).toBeGreaterThan(0);

        for (const jobTitle of jobTitles) {
            // Soft assertion is used to continue checking all job titles were matched,even one fails
            await expect.soft(jobTitle).toHaveText(jobName, { containing: true, ignoreCase: true });
        }
    });
});

describe('About page', () => {
    before(async () => {
        await aboutPage.open();
    });

    it('should have correctly opened webpage', async () => {
        await expect(aboutPage.titleLocator).toHaveText(data.testData.AboutPage.text, { containing: true });
    });

});

describe('Services Page', () => {
    before(async () => {
        await servicesPage.open();
    });

    it('Should Validate the services List Items', async () => {
        const actualServices = await servicesPage.serviceListItems();

        const expectedServices = Array.isArray(data.testData.services) ? data.testData.services : Object.values(data.testData.services);

        expect(actualServices.sort()).toEqual([...expectedServices].sort());
    });
});
