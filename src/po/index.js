const MainPage = require('./pages/main.page');
const AboutPage = require('./pages/about.page');
const CareersPage = require('./pages/careers.page');
const ServicesPage = require('./pages/services.page');

const mainPage = new MainPage();
const aboutPage = new AboutPage();
const careersPage = new CareersPage();
const servicesPage = new ServicesPage();   
module.exports = { mainPage, aboutPage, careersPage, servicesPage };
