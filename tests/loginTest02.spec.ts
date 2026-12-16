import {test,expect} from "@playwright/test"
import {loginpg} from "../page/LoginPage"
import { beforeEach } from "node:test"

// hard coded TestData
const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "rohitpune27@gmail.com"
let password = 'Rohit@123'
let errorMessage = 'Incorrect email or password.'
let InvalidPassword = 'abc'
let login :loginpg

test.beforeEach(async({page})=>{
      login = new loginpg(page)         //repeted code in every test only once
await login.navigateToUrl(url)          //repeted code in every test only once
})


test('valid login',async({page})=>{
await login.loginIntoApplication(email,password)
await expect(login.loginPageValidate).toBeVisible()
})


test('Invalid login',async({page})=>{
await login.loginIntoApplication(email,InvalidPassword)
await expect(login.errorMessage).toBeVisible()
})
