import {test,expect} from "@playwright/test"
import {loginpg} from "../page/LoginPage"
import { beforeEach } from "node:test"
import data from "../testdata/login.json"
      
let login :loginpg

test.beforeEach(async({page})=>{
    test.slow();
      login = new loginpg(page)         //repeted code in every test only once
await login.navigateToUrl(data.url)          //repeted code in every test only once
})

test('valid login',async({page})=>{
await login.loginIntoApplication(data.email, data.password)
await expect(login.loginPageValidate).toBeVisible()
})

test('Invalid login',async({page})=>{
await login.loginIntoApplication(data.email,data.InvalidPassword)
await expect(login.errorMessage).toBeVisible()
})
