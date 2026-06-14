import { $ } from '@wdio/globals'
import Page from '../base/page.ts'

class ProductPage extends Page {
    private get inputSearchProduct() {
        return $('#search_product')
    }

    private get btnSubmitSearch() {
        return $('#submit_search')
    }

    private get btnContinueShopping() {
        return $('button.btn.btn-success.close-modal')
    }

    private async searchProduct(productName: string) {
        await this.scrollTo(this.inputSearchProduct)
        await this.inputSearchProduct.setValue(productName)

        await this.scrollTo(this.btnSubmitSearch)
        await this.btnSubmitSearch.click()
    }

    private async addProductToCart(productName: string) {
        // Add product item to cart
        const productCard = $(
            `//div[contains(@class,'productinfo')][.//p[text()='${productName}']]`,
        )

        await this.scrollTo(productCard)
        const addToCartButton = productCard.$(
            `.//a[contains(@class,'add-to-cart')]`,
        )
        await addToCartButton.click()

        // Continue Shopping popup
        await this.btnContinueShopping.waitForClickable()
        await this.btnContinueShopping.click()
    }

    public async searchAndAddProduct(productName: string) {
        await this.searchProduct(productName)
        await this.addProductToCart(productName)
    }

    public open() {
        return super.open('products')
    }
}

export default new ProductPage()
