class BasePage {
    constructor(url='/') {
        this.url = url;
    }

    get acceptCookiesButton(){
        return $('#onetrust-accept-btn-handler');
    }
    async acceptCookiesIfDisplayed(){
        try {
            await this.acceptCookiesButton.waitForDisplayed({ timeout: 3000 });
            await this.acceptCookiesButton.click();
            await this.acceptCookiesButton.waitForDisplayed({ timeout: 3000, reverse: true });
        } catch {
            
        }
    }
    async open() {
        await browser.url(this.url);
        await this.acceptCookiesIfDisplayed();
    }
}

module.exports = BasePage;