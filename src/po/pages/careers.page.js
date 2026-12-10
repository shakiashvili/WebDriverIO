const  BasePage   = require('./base.page');
// const { SERVICES } = require('../tests/constants/services');

class CareersPage extends BasePage {
    constructor() {
        super('/careers');
    }
    get searchLocator() {
        return $("(//span[text()='Start Your Search Here'])[1]");
    }
    get searchButtonLocator() {
        return $("//button[@name='submit_search_box_button']");
    }
    get searchInputLocator() {
        return $("//input[@name='search']");
    }
    
    get jobTitlesLocator() {
        return $$("//*[contains(@class,'JobCard_labelLink')]");
    }
    get firstJobTitleLocator() {
        return $("(//*[contains(@class,'JobCard_labelLink')])[1]");
    }   
}

module.exports = CareersPage;