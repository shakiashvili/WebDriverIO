const BasePage  = require('./base.page');

class AboutPage extends BasePage {
    constructor() {
        super('/about');
    }   
    get titleLocator() {
        return $("(//h1//span//span[text()='About'])[1]");
    }
}

module.exports = AboutPage;