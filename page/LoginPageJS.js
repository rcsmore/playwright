import { Locator, Page } from "@playwright/test";

export class loginpageJS 
{
   
    constructor(page) 
    { 
        this.page = page
        this.email = page.locator('#userEmail')
        this.password = page.locator('#userPassword')
        this.loginButton = page.locator('#login')
        this.loginPageValidate = page.getByText(' Sign Out ')
        this.errorMessage = page.locator('#toast-container')

    }

    // methods
    async navigateToUrl(url)
    {
        await this.page.goto(url) //actions
    }

    async loginIntoApplication(username, password)
    {
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }

}