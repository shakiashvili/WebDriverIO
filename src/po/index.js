const MainPage = require('./pages/main.page');
const CareersPage = require('./pages/careers.page');
const AboutPage = require('./pages/about.page');
const ServicesPage = require('./pages/services.page');

/**
 * @param name {'main' | 'careers' | 'about' | 'services'}
 * @returns {MainPage | CareersPage | AboutPage | ServicesPage}
 */
function page(name) {
    const items = {
        main: () => new MainPage(),
        careers: () => new CareersPage(),
        about: () => new AboutPage(),
        services: () => new ServicesPage(),
    };

    const createPage = items[name.toLowerCase()];
    if (!createPage) {
        throw new Error(`Unknown page "${name}"`);
    }

    return createPage();
}

module.exports = {
    MainPage,
    CareersPage,
    AboutPage,
    ServicesPage,
    page,
};