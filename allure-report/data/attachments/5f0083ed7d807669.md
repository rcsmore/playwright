# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hrmlogintest.spec.ts >> valid login
- Location: tests\hrmlogintest.spec.ts:13:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('oxd-topbar-header-title')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('oxd-topbar-header-title') with timeout 5000ms
  - waiting for locator('oxd-topbar-header-title')

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "Dashboard" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: lama e
      - text: 
  - navigation "Topbar Menu":
    - list:
      - button ""
- text: 
- paragraph: Time at Work
- separator
- img "profile picture"
- paragraph: Punched In
- paragraph: "Punched In: Today at 10:09 AM (GMT -7)"
- text: 0h 58m Today
- button ""
- separator
- paragraph: This Week
- paragraph: Dec 07 - Dec 13
- text: 
- paragraph: 0h 14m
- text: 
- paragraph: My Actions
- separator
- button
- paragraph: (14) Leave Requests to Approve
- button
- paragraph: (1) Pending Self Review
- button
- paragraph: (1) Candidate to Interview
- text: 
- paragraph: Quick Launch
- separator
- button "Assign Leave"
- paragraph: Assign Leave
- button "Leave List"
- paragraph: Leave List
- button "Timesheets"
- paragraph: Timesheets
- button "Apply Leave"
- paragraph: Apply Leave
- button "My Leave"
- paragraph: My Leave
- button "My Timesheet"
- paragraph: My Timesheet
- text: 
- paragraph: Buzz Latest Posts
- separator
- img "profile picture"
- paragraph: lama mohammed e
- paragraph: 2026-10-12 11:06 PM
- separator
- paragraph: "QA edit test QYq315Y7: Officia decens coniecto delibero taceo suppellex vilis. [Edited: odio accedo ut PbkEBdyM]"
- img "profile picture"
- paragraph: lama mohammed e
- paragraph: 2026-10-12 11:05 PM
- separator
- paragraph: "QA edit test f7TkWERY: Defaeco absens collum abundans vita curiositas optio victus."
- img "profile picture"
- paragraph: lama mohammed e
- paragraph: 2026-10-12 11:05 PM
- separator
- paragraph: "QA edit test CfTvuUr1: Acquiro adeo armarium amplexus asper depraedor corroboro."
- img "profile picture"
- paragraph: lama mohammed e
- paragraph: 2026-10-12 10:50 PM
- separator
- paragraph: Шановні колеги! Нагадуємо, що робочий графік компанії Smart Office — з понеділка по п’ятницю, з 09:00 до 18:00. Просимо своєчасно фіксувати робочий час у системі та завчасно подавати заявки на відпустку. Дякуємо за співпрацю! [QA edit verification - dummy update 2026-12-10 23:03]
- img "profile picture"
- paragraph: lama mohammed e
- paragraph: 2026-10-12 10:47 PM
- separator
- paragraph: Excited for testing!
- paragraph: Employees on Leave Today
- text: 
- separator
- img "No Content"
- paragraph: No Employees are on Leave Today
- text: 
- paragraph: Employee Distribution by Sub Unit
- separator
- list:
  - listitem: Engineering
  - listitem: Human Resources
  - listitem: Administration
  - listitem: Client Services
  - listitem: Unassigned
- text: 
- paragraph: Employee Distribution by Location
- separator
- list:
  - listitem: Texas R&D
  - listitem: New York Sales Office
  - listitem: Unassigned
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  1  | 
  2  | import{test, Page, expect} from "@playwright/test"
  3  | import { hrmloginpg } from "../page/hrmlogin"
  4  | import data from "../testdata/hrm.json"
  5  | import { beforeEach } from "node:test"
  6  | 
  7  | let hrmlogin :hrmloginpg
  8  | test.beforeEach(async ({page})=> {
  9  |            hrmlogin = new hrmloginpg(page)
  10 |      await  hrmlogin.navigateToUrl(data.url)
  11 | 
  12 | })
  13 | test("valid login", async({page})=> {
  14 |         await hrmlogin.loginTopage(data.username, data.password)
> 15 |         await expect(hrmlogin.loginvalidation).toBeVisible();   
     |                                                ^ Error: expect(locator).toBeVisible() failed
  16 | })
  17 | test("invalid login",async({page})=>{
  18 |     await hrmlogin.loginTopage(data.username, data.invalidPassword)
  19 |     await expect(hrmlogin.errormessege).toBeVisible();
  20 | 
  21 | })
```