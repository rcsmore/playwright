
import { Locator, Page } from "@playwright/test";

//class
export class hrmloginpg {
page : Page
username: Locator
password : Locator
loginbutton : Locator
loginvalidation : Locator
errormessege : Locator

    //constructor
 constructor(page: Page)
 {
    this.page= page
    this.username = page.locator ('//input [@name="username"]')
    this.password = page.locator('[type="password"]')
    this.loginbutton = page.locator('[type="submit"]')
    this.loginvalidation = page.locator('//div[@class="oxd-topbar-header-title"]')
    this.errormessege = page.getByText('Invalid credentials')
 }

 //method
    async navigateToUrl(url:string){
    await this.page.goto(url)
    
    }
    
    async loginTopage(username:string, password:string){
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginbutton.click()
    }

}