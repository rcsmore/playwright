import {test,expect} from "@playwright/test"
import {loginpageJS} from "../page/LoginPageJS"
import {beforeEach} from "node:test"
import data from "../testdata/login.json"

let loginJS

test.beforeEach(async({page})=>{
      loginJS = new loginpageJS(page)         //repeted code in every test only once
await loginJS.navigateToUrl(data.url)          //repeted code in every test only once
})

test('valid login',async({page})=>{
await loginJS.loginIntoApplication(data.email, data.password)
await expect(loginJS.loginPageValidate).toBeVisible()
})

test('Invalid login',async({page})=>{
await loginJS.loginIntoApplication(data.email,data.InvalidPassword)
await expect(loginJS.errorMessage).toBeVisible()
})
