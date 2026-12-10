const BasePage = require('./base.page');

class ServicesPage extends BasePage {
    constructor() {
        super('/services');
    }

    get serviceListItemsLocator() {
        return $$("//div[contains(@class, 'button-in-columns')]//span[contains(@class, 'button__content--desktop')]");
    }

    async serviceListItems() {
        await browser.waitUntil(
            async () => (await this.serviceListItemsLocator).length > 0,
            { timeout: 2000, timeoutMsg: 'Services list items did not load in time' }
        );

        const actualServices = [];
        for (const service of await this.serviceListItemsLocator) {
            actualServices.push((await service.getText()).trim());
        }
        return actualServices.filter(Boolean);
    }
}

module.exports = ServicesPage;