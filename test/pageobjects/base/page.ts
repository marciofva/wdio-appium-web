import { browser } from '@wdio/globals'

export default class Page {
    public open(path: string) {
        return browser.url(`/${path}`)
    }

    protected get isAndroid() {
        return browser.isAndroid
    }

    protected get isIOS() {
        return browser.isIOS
    }

    protected async scrollTo(element: ChainablePromiseElement) {
        if (this.isAndroid) {
            await element.scrollIntoView()
        } else {
            await browser.execute('mobile: scroll', {
                direction: 'down',
            })
        }
    }
}
