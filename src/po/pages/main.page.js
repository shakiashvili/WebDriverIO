const BasePage = require('./base.page');

class MainPage extends BasePage{
    constructor() {
        super('/');
    }
    get titleLocator() {
        return $("(//span[text()=\": Accelerating AI-Native Enterprise-Wide Transformation\"])[1]");
    }
}



module.exports = MainPage;