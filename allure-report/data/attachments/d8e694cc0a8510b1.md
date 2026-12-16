# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hrmlogintest.spec.ts >> valid login
- Location: tests\hrmlogintest.spec.ts:13:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[type="username"]')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.9.1
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | 
  2  | import { Locator, Page } from "@playwright/test";
  3  | 
  4  | //class
  5  | export class hrmloginpg {
  6  | page : Page
  7  | username: Locator
  8  | password : Locator
  9  | loginbutton : Locator
  10 | loginvalidation : Locator
  11 | errormessege : Locator
  12 | 
  13 |     //constructor
  14 |  constructor(page: Page)
  15 |  {
  16 |     this.page= page
  17 |     this.username = page.locator ('[type="username"]')
  18 |     this.password = page.locator('[type="password"]')
  19 |     this.loginbutton = page.locator('[type="submit"]')
  20 |     this.loginvalidation = page.locator("oxd-topbar-header-title")
  21 |     this.errormessege = page.getByText('Invalid credentials')
  22 |  }
  23 | 
  24 |  //method
  25 |     async navigateToUrl(url:string){
  26 |     await this.page.goto(url)
  27 |     
  28 |     }
  29 |     
  30 |     async loginTopage(username:string, password:string){
> 31 |     await this.username.fill(username)
     |                         ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  32 |     await this.password.fill(password)
  33 |     await this.loginbutton.click()
  34 |     }
  35 | 
  36 | }
```