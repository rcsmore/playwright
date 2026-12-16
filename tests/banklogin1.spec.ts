import{test, Page, expect} from "@playwright/test"
import{bankLoginPage} from "../page/banklogin"
import data from "../testdata/bank.json"
import { beforeEach } from "node:test"

let login: bankLoginPage

test.beforeEach(async ({page})=>{
    login = new bankLoginPage(page)
   await login.navigatebankUrl(data.url)
})

test("login with valid credential",async ({page})=>{
    await login.enterUserName(data.username);
    await login.enterPassword(data.password);
    await login.clickOnloginButton();
    await expect(login.singOut).toBeVisible();
    await login.clickOnlogOutButton();
    
    await page.reload()
   
    console.log("login with valid username and empty password")
    await login.enterUserName(data.username);
    await login.clickOnloginButton();
    await expect(login.emptyPasswordException).toBeVisible();

    await page.reload()
    
    console.log("login with empty username and valid password")
    await login.enterPassword(data.password);
    await login.clickOnloginButton();
    await expect(login.emptyUsernameException).toBeVisible();

    await page.reload()
    
    console.log("login with valid username and invalid password")
    await login.enterUserName(data.username);
    await login.enterPassword(data.InvalidPassword)
    await login.clickOnloginButton();
    await expect(login.exception).toBeVisible();

    await page.reload()
    
    console.log("login with invalid username and valid password")
    await login.enterUserName(data.Invalidusername);
    await login.enterPassword(data.password);
    await login.clickOnloginButton();
    await expect(login.exception).toBeVisible();
})