export const androidCapabilities: WebdriverIO.Capabilities = {
    platformName: 'Android',

    browserName: 'Chrome',

    'appium:automationName': 'UiAutomator2',
    'appium:newCommandTimeout': 300,

    'appium:chromedriverExecutable': 'drivers/chromedriver.exe',

    'wdio:enforceWebDriverClassic': true,

    'goog:chromeOptions': {
        args: [
            '--disable-notifications',
            '--disable-popup-blocking',
            '--disable-save-password-bubble',

            // block google ads
            '--host-resolver-rules=MAP googleads.g.doubleclick.net 127.0.0.1, MAP pagead2.googlesyndication.com 127.0.0.1',
        ],
    },
}
