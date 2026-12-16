import{test, Page, expect} from "@playwright/test"
import{bankLoginPage} from "../page/banklogin"
import data from "../testdata/bank.json"
import { beforeEach } from "node:test"

let login: bankLoginPage

test.beforeEach(async ({page})=>{
    login = new bankLoginPage(page)
   await login.navigatebankUrl(data.url)
})

test("login with valid userid and valid password",async ({page})=>{
    await login.enterUserName(data.username);
    await login.enterPassword(data.password);
    await login.clickOnloginButton();
    await expect(login.singOut).toBeVisible();
    await login.clickOnlogOutButton();
})

test ("login with valid username and empty password", async({page})=>{
    await login.enterUserName(data.username);
    await login.clickOnloginButton();
    await expect(login.emptyPasswordException).toBeVisible();
})

test ("login with empty username and valid password", async({page})=>{
    await login.enterPassword(data.password);
    await login.clickOnloginButton();
    await expect(login.emptyUsernameException).toBeVisible();
})

test ("login with valid username and invalid password", async({page})=>{
    await login.enterUserName(data.username);
    await login.enterPassword(data.InvalidPassword)
    await login.clickOnloginButton();
    await expect(login.exception).toBeVisible();
})

test ("login with invalid username and valid password", async({page})=>{
    await login.enterUserName(data.Invalidusername);
    await login.enterPassword(data.password);
    await login.clickOnloginButton();
    await expect(login.exception).toBeVisible();
})