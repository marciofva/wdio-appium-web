import { $ } from '@wdio/globals'
import Page from '../base/page.ts'

class LoginPage extends Page {
    private get inputUsername() {
        return $('input[data-qa="login-email"]')
    }

    private get inputPassword() {
        return $('input[data-qa="login-password"]')
    }

    private get btnSubmit() {
        return $('button[data-qa="login-button"]')
    }

    public async login(username: string, password: string) {
        await this.inputUsername.setValue(username)
        await this.inputPassword.setValue(password)
        await this.btnSubmit.waitForClickable()
        await this.btnSubmit.doubleClick()
    }

    public open() {
        return super.open('login')
    }
}

export default new LoginPage()
