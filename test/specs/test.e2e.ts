import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login/login.page.ts'
import ProductPage from '../pageobjects/product/product.page.ts'
import CartPage from '../pageobjects/cart/cart.page.ts'
import CheckoutPage from '../pageobjects/checkout/checkout.page.ts'
import Data from '../../fixtures/data.js'
import ApiService from '../../services/api.service.ts'

describe('Order placement', () => {
    beforeEach('User Authentication', async () => {
        LoginPage.open()
        await LoginPage.login(
            Data.loginCredential.email,
            Data.loginCredential.password,
        )
        await $('i.fa.fa-user').waitForDisplayed({ timeout: 15000 })
    })
    it('should successfully place an order for a single product', async () => {
        const productNames = await ApiService.getProductNames()
        const randomProductItem =
            productNames[Math.floor(Math.random() * productNames.length)]

        ProductPage.open()
        await ProductPage.searchAndAddProduct(randomProductItem)

        CartPage.open()
        await CartPage.proceedToCheckout()
        await CartPage.placeOrder()

        const creditCardInfo = Data.creditCard.valid

        await CheckoutPage.submitPayment(
            creditCardInfo.cardName,
            creditCardInfo.cardNumber,
            creditCardInfo.cvc,
            creditCardInfo.expiryMonth,
            creditCardInfo.expiryYear,
        )

        expect(await CheckoutPage.orderConfirmationMessage()).toBe(
            'Congratulations! Your order has been confirmed!',
        )
        expect(await browser.getUrl()).toContain('payment_done')
        const invoice = await CheckoutPage.downloadInvoiceLink()
        expect(await invoice.isExisting()).toBe(true)
    })
})
