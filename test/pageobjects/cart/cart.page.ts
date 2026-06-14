import { $ } from '@wdio/globals'
import Page from '../base/page.ts'

class CartPage extends Page {
    private get btnReviewOrder() {
        return $('a.btn.btn-default.check_out')
    }

    private get btnPlaceOrder() {
        return $('a[href="/payment"]')
    }

    public async proceedToCheckout() {
        await this.btnReviewOrder.waitForClickable()
        await this.btnReviewOrder.click()
    }

    public async placeOrder() {
        await this.btnPlaceOrder.waitForClickable()
        await this.btnPlaceOrder.click()
    }

    public open() {
        return super.open('view_cart')
    }
}

export default new CartPage()
