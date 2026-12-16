import {test,expect} from "@playwright/test"
import {loginpg} from "../page/LoginPage"

// hard coded TestData
const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "rohitpune27@gmail.com"
let password = 'Rohit@123'
let errorMessage = 'Incorrect email or password.'
let InvalidPassword = 'abc'

test('Valid login',async({page})=>{
// create the object of the class
const login = new loginpg(page)         //repeted code in every test

//call methods from pageclass and pass the test data whichever require
await login.navigateToUrl(url)          //repeted code in every test
await login.loginIntoApplication(email,password)
await expect(login.loginPageValidate).toBeVisible()

})

test('Invalid login',async({page})=>{
const login = new loginpg(page)         //repeted code in every test
await login.navigateToUrl(url)          //repeted code in every test
await login.loginIntoApplication(email,InvalidPassword)
await expect(login.errorMessage).toBeVisible()

})

//we need to use hooks to minimize the repeted test code 