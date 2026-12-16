# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: banklogin.spec.ts >> login with invalid password
- Location: tests\banklogin.spec.ts:21:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('The username or password you entered is incorrect.')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('The username or password you entered is incorrect.') with timeout 5000ms
  - waiting for getByText('The username or password you entered is incorrect.')

```

```yaml
- link "Skip to content":
  - /url: "#main-content"
- main:
  - heading "SecureBank" [level=1]
  - paragraph: Sign in to your account
  - alert:
    - text: Please enter your password.
    - button "Dismiss error": ✕
  - form "Sign in form":
    - text: Username
    - textbox "Username":
      - /placeholder: Enter username
      - text: abc@123
    - text: Password
    - textbox "Password":
      - /placeholder: Enter password
    - button "Show password"
    - checkbox "Remember me"
    - text: Remember me
    - button "Sign in to SecureBank": Sign In
  - link "Forgot password?":
    - /url: /bank/forgot-password
  - paragraph: Test credentials
  - table:
    - rowgroup:
      - row "Username Password Description":
        - columnheader "Username"
        - columnheader "Password"
        - columnheader "Description"
    - rowgroup:
      - row "standard_user Copy username standard_user bank_sauce Copy password for standard_user Full access":
        - cell "standard_user Copy username standard_user":
          - text: standard_user
          - button "Copy username standard_user"
        - cell "bank_sauce Copy password for standard_user":
          - text: bank_sauce
          - button "Copy password for standard_user"
        - cell "Full access"
      - row "locked_user Copy username locked_user bank_sauce Copy password for locked_user Locked account":
        - cell "locked_user Copy username locked_user":
          - text: locked_user
          - button "Copy username locked_user"
        - cell "bank_sauce Copy password for locked_user":
          - text: bank_sauce
          - button "Copy password for locked_user"
        - cell "Locked account"
      - row "frozen_user Copy username frozen_user bank_sauce Copy password for frozen_user Frozen — no transfers":
        - cell "frozen_user Copy username frozen_user":
          - text: frozen_user
          - button "Copy username frozen_user"
        - cell "bank_sauce Copy password for frozen_user":
          - text: bank_sauce
          - button "Copy password for frozen_user"
        - cell "Frozen — no transfers"
      - row "overdraft_user Copy username overdraft_user bank_sauce Copy password for overdraft_user Negative balance":
        - cell "overdraft_user Copy username overdraft_user":
          - text: overdraft_user
          - button "Copy username overdraft_user"
        - cell "bank_sauce Copy password for overdraft_user":
          - text: bank_sauce
          - button "Copy password for overdraft_user"
        - cell "Negative balance"
      - row "slow_user Copy username slow_user bank_sauce Copy password for slow_user Slow loading":
        - cell "slow_user Copy username slow_user":
          - text: slow_user
          - button "Copy username slow_user"
        - cell "bank_sauce Copy password for slow_user":
          - text: bank_sauce
          - button "Copy password for slow_user"
        - cell "Slow loading"
      - row "error_user Copy username error_user bank_sauce Copy password for error_user Wrong loan total":
        - cell "error_user Copy username error_user":
          - text: error_user
          - button "Copy username error_user"
        - cell "bank_sauce Copy password for error_user":
          - text: bank_sauce
          - button "Copy password for error_user"
        - cell "Wrong loan total"
      - row "admin_user Copy username admin_user admin_sauce Copy password for admin_user Admin view":
        - cell "admin_user Copy username admin_user":
          - text: admin_user
          - button "Copy username admin_user"
        - cell "admin_sauce Copy password for admin_user":
          - text: admin_sauce
          - button "Copy password for admin_user"
        - cell "Admin view"
- alert
- button "Send feedback or report an issue"
```

# Test source

```ts
  1  | import{test, Page, expect} from "@playwright/test"
  2  | import{bankLoginPage} from "../page/banklogin"
  3  | import data from "../testdata/bank.json"
  4  | import { beforeEach } from "node:test"
  5  | 
  6  | let login: bankLoginPage
  7  | 
  8  | test.beforeEach(async ({page})=>{
  9  |     login = new bankLoginPage(page)
  10 |    await login.navigatebankUrl(data.url)
  11 | })
  12 | 
  13 | test("loginWithValid Crediatioal",async ({page})=>{
  14 |     await login.enterUserName(data.username);
  15 |     await login.enterPassword(data.password);
  16 |     await login.clickOnloginButton();
  17 |     await expect(login.singOut).toBeVisible();
  18 |     await login.clickOnlogOutButton();
  19 | })
  20 | 
  21 | test ("login with invalid password", async({page})=>{
  22 |     await login.enterUserName(data.username);
  23 |     await login.enterUserName(data.InvalidPassword);
  24 |     await login.clickOnloginButton();
> 25 |     await expect(login.exception).toBeVisible();
     |                                   ^ Error: expect(locator).toBeVisible() failed
  26 | })
  27 | 
  28 | test ("login with invalid Username", async({page})=>{
  29 |     await login.enterUserName(data.Invalidusername);
  30 |     await login.enterUserName(data.password);
  31 |     await expect(login.exception).toBeVisible();
  32 | })
```