import { $ } from '@wdio/globals'
import Page from '../base/page.js'

class CheckoutPage extends Page {
    private get inputCardName() {
        return $('input[data-qa="name-on-card"]')
    }

    private get inputCardNumber() {
        return $('input[data-qa="card-number"]')
    }

    private get inputCVC() {
        return $('input[data-qa="cvc"]')
    }

    private get inputExpiryMonth() {
        return $('input[data-qa="expiry-month"]')
    }

    private get inputExpiryYear() {
        return $('input[data-qa="expiry-year"]')
    }

    private get btnSubmit() {
        return $('#submit')
    }

    private get lblOrderStatus() {
        return $('h2[data-qa="order-placed"] + p')
    }

    public async submitPayment(
        cardName: string,
        CardNumber: string,
        cvc: string,
        expiryMonth: string,
        expiryYear: string,
    ) {
        await this.inputCardName.setValue(cardName)
        await this.inputCardNumber.setValue(CardNumber)
        await this.inputCVC.setValue(cvc)
        await this.inputExpiryMonth.setValue(expiryMonth)
        await this.inputExpiryYear.setValue(expiryYear)
        await this.btnSubmit.waitForClickable()
        await this.btnSubmit.doubleClick()
    }

    public async orderConfirmationMessage() {
        return await this.lblOrderStatus.getText()
    }

    public async downloadInvoiceLink() {
        let invoiceNumber = (await browser.getUrl()).split('payment_done/')
        return $(`a[href*="/download_invoice/${invoiceNumber[1]}"]`)
    }
}

export default new CheckoutPage()
