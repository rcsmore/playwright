import {test, expect} from '@playwright/test'
import { loginpg } from '../page/LoginPage'
import { dashboardPage } from '../page/dashboard'
import data from "../testdata/login.json"

let lp:loginpg
let dp:dashboardPage

test.beforeEach(async({page}) =>{
    lp = new loginpg(page)
    dp = new dashboardPage(page)
    await lp.navigateToUrl(data.url)
    await lp.loginIntoApplication(data.email, data.password)
    await expect(lp.loginPageValidate).toBeVisible()
})

test('add to cart', async() =>{
    await dp.searchProduct(data.productName, ' Add To Cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
})

test('view product',async()=>{
    await dp.searchProduct(data.productName,' View')
    await expect(dp.viewPageProductName).toHaveText(data.productName)
})