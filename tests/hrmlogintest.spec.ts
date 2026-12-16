
import{test, Page, expect} from "@playwright/test"
import { hrmloginpg } from "../page/hrmlogin"
import data from "../testdata/hrm.json"
import { beforeEach } from "node:test"

let hrmlogin :hrmloginpg
test.beforeEach(async ({page})=> {
           hrmlogin = new hrmloginpg(page)
     await  hrmlogin.navigateToUrl(data.url)

})
test("valid login", async({page})=> {
        await hrmlogin.loginTopage(data.username, data.password)
        await expect(hrmlogin.loginvalidation).toBeVisible();   
})
test("invalid login",async({page})=>{
    await hrmlogin.loginTopage(data.username, data.invalidPassword)
    await expect(hrmlogin.errormessege).toBeVisible();

})