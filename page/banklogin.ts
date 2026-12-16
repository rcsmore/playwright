import{Locator, Page} from "@playwright/test"

export class bankLoginPage
{
    page : Page;
    username: Locator
    password: Locator
    signIn : Locator
    singOut: Locator
    exception : Locator
    emptyPasswordException : Locator
    emptyUsernameException : Locator
   

    constructor(page : Page){
        this.page = page
        this.username  = page.locator('[id="login-username"]')
        this.password  = page.locator('[id="login-password"]')
        this.signIn    = page.locator('[type="submit"]')
        this.singOut   = page.getByText('Logout')
        this.exception = page.getByText('The username or password you entered is incorrect.')
        this.emptyPasswordException = page.getByText('Please enter your password.')
        this.emptyUsernameException = page.getByText('Please enter your username.')
    }

     async navigatebankUrl(url:string)
    {
        await this.page.goto(url)
    }
   
    async enterUserName(username:string)
    {
        await this.username.fill(username)
    }
   
    async enterPassword(password:string)
    {
        await this.password.fill(password)
    }
   
    async clickOnloginButton()
    {
        await this.signIn.click()
    }
   
    async clickOnlogOutButton()
    {
        await this.singOut.click()
    }


}