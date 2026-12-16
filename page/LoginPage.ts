import { Locator, Page } from "@playwright/test";

export class loginpg {
// class >> defin elements >> constructor(parameterized) >> methods
// elements are email, password and button
// page properties will be common on all the pages
page: Page // this is the common properties that is present on all the page
email: Locator
password: Locator
loginButton: Locator
loginPageValidate: Locator
errorMessage: Locator

constructor(page: Page) { // constructor in playwright framework will always be the parameterized.
// locator of all the properties need to be written inside the constructor
this.page = page
this.email = this.page.locator('#userEmail')
this.password = this.page.locator('#userPassword')
this.loginButton = this.page.locator('#login')
this.loginPageValidate = this.page.getByText(' Sign Out ')
this.errorMessage = this.page.locator('#toast-container')
}

// methods/actions
async navigateToUrl(url:string){
await this.page.goto(url)
}

async loginIntoApplication(username:string, password:string){
await this.email.fill(username)
await this.password.fill(password)
await this.loginButton.click()
}
}