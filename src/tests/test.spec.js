const { ROUTES } = require('./constants/routes');
const { SERVICES } = require('./constants/services');

describe('Main page', () => {
    before(async () => {
        await browser.url(ROUTES.HOME);
    });

    it('should have the correct title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('EPAM'));
    });
    it('should have correctly opened webpage', async () => {
        const mainPageTitleLocator = await $("(//span[text()=\": Accelerating AI-Native Enterprise-Wide Transformation\"])[1]");
        // toHaveText() method is used for checking the containing of the text in the element!
        await expect(mainPageTitleLocator).toHaveText('Accelerating AI-Native Enterprise-Wide Transformation', { containing: true});  
    });
});
describe('Careers page', () => {
    beforeEach(async () => {
        await browser.url(ROUTES.CAREERS);
    });

    it('should have the correct title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('Careers'));
    });
    it('Should find specific jobs', async() =>{
        // The hardcoded Locators and Values could be used from data file
        let jobName = "QA Automation Engineer"; 
        // The logic is following, on Careers page,click on start your search button, then input the job name
        // and clicking search button,after that validating in the job results array items contain the job name
        const searchInputLocator = await $("//input[@name='search']");
        await $("(//span[text()='Start Your Search Here'])[1]").click();
        await searchInputLocator.setValue('Automation Engineer');
        await $("//button[@name='submit_search_box_button']").click();
        const jobTitles = await $$(".JobCard_labelLink__cslqy");
        for(const jobTitle of jobTitles) {
            await expect(jobTitle).toHaveText(jobName, { containing: true, ignoreCase: true })
        }
    })
});

describe('About page', () => {
    beforeEach(async () => {
        await browser.url(ROUTES.ABOUT);
    });

    it('should have correctly opened webpage', async () => {
        const aboutPageTitleLocator = await $("//h1//span//span[text()='About']");
        await expect(aboutPageTitleLocator).toExist();
    });

});

describe('Services Page', () => {
    before(async () => {
        await browser.url(ROUTES.SERVICES);
    });

    it('Should Validate the services List Items', async () => {
        const selector = "//div[@class='button-in-columns']//span[@class='button__content button__content--desktop']";
        const servicesListItems = await $$(selector);
        const actualServices = [];

        for (const service of servicesListItems) {
            actualServices.push((await service.getText()).trim());
        }

        const expectedServices = Array.isArray(SERVICES) ? SERVICES : Object.values(SERVICES);

        expect(actualServices.sort()).toEqual([...expectedServices].sort());
    });
});
