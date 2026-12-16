# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: banklogin1.spec.ts >> login with valid credential
- Location: tests\banklogin1.spec.ts:13:5

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]:
  - link "Skip to content" [ref=f4e2] [cursor=pointer]:
    - /url: "#main-content"
  - main [ref=f4e3]:
    - generic [ref=f4e6]:
      - generic [ref=f4e13]:
        - heading "SecureBank" [level=1] [ref=f4e14]
        - paragraph [ref=f4e15]: Sign in to your account
      - generic [ref=f4e16]:
        - form "Sign in form" [ref=f4e17]:
          - generic [ref=f4e18]:
            - generic [ref=f4e19]: Username
            - textbox "Username" [ref=f4e20]:
              - /placeholder: Enter username
          - generic [ref=f4e21]:
            - generic [ref=f4e22]: Password
            - generic [ref=f4e23]:
              - textbox "Password" [ref=f4e24]:
                - /placeholder: Enter password
              - button "Show password" [ref=f4e25]
          - generic [ref=f4e29]:
            - checkbox "Remember me" [ref=f4e30]
            - checkbox [aria-hidden] [ref=f4e31]
            - generic [ref=f4e32] [cursor=pointer]: Remember me
          - button "Sign in to SecureBank" [ref=f4e33]: Sign In
        - link "Forgot password?" [ref=f4e35] [cursor=pointer]:
          - /url: /bank/forgot-password
      - generic [ref=f4e36]:
        - paragraph [ref=f4e37]: Test credentials
        - table [ref=f4e39]:
          - rowgroup [ref=f4e40]:
            - row [ref=f4e41]:
              - columnheader "Username" [ref=f4e42]
              - columnheader "Password" [ref=f4e43]
              - columnheader "Description" [ref=f4e44]
          - rowgroup [ref=f4e45]:
            - row [ref=f4e46]:
              - cell [ref=f4e47]:
                - generic [ref=f4e48]:
                  - text: standard_user
                  - button "Copy username standard_user" [ref=f4e49]
              - cell [ref=f4e53]:
                - generic [ref=f4e54]:
                  - text: bank_sauce
                  - button "Copy password for standard_user" [ref=f4e55]
              - cell "Full access" [ref=f4e59]
            - row [ref=f4e60]:
              - cell [ref=f4e61]:
                - generic [ref=f4e62]:
                  - text: locked_user
                  - button "Copy username locked_user" [ref=f4e63]
              - cell [ref=f4e67]:
                - generic [ref=f4e68]:
                  - text: bank_sauce
                  - button "Copy password for locked_user" [ref=f4e69]
              - cell "Locked account" [ref=f4e73]
            - row [ref=f4e74]:
              - cell [ref=f4e75]:
                - generic [ref=f4e76]:
                  - text: frozen_user
                  - button "Copy username frozen_user" [ref=f4e77]
              - cell [ref=f4e81]:
                - generic [ref=f4e82]:
                  - text: bank_sauce
                  - button "Copy password for frozen_user" [ref=f4e83]
              - cell "Frozen — no transfers" [ref=f4e87]
            - row [ref=f4e88]:
              - cell [ref=f4e89]:
                - generic [ref=f4e90]:
                  - text: overdraft_user
                  - button "Copy username overdraft_user" [ref=f4e91]
              - cell [ref=f4e95]:
                - generic [ref=f4e96]:
                  - text: bank_sauce
                  - button "Copy password for overdraft_user" [ref=f4e97]
              - cell "Negative balance" [ref=f4e101]
            - row [ref=f4e102]:
              - cell [ref=f4e103]:
                - generic [ref=f4e104]:
                  - text: slow_user
                  - button "Copy username slow_user" [ref=f4e105]
              - cell [ref=f4e109]:
                - generic [ref=f4e110]:
                  - text: bank_sauce
                  - button "Copy password for slow_user" [ref=f4e111]
              - cell "Slow loading" [ref=f4e115]
            - row [ref=f4e116]:
              - cell [ref=f4e117]:
                - generic [ref=f4e118]:
                  - text: error_user
                  - button "Copy username error_user" [ref=f4e119]
              - cell [ref=f4e123]:
                - generic [ref=f4e124]:
                  - text: bank_sauce
                  - button "Copy password for error_user" [ref=f4e125]
              - cell "Wrong loan total" [ref=f4e129]
            - row [ref=f4e130]:
              - cell [ref=f4e131]:
                - generic [ref=f4e132]:
                  - text: admin_user
                  - button "Copy username admin_user" [ref=f4e133]
              - cell [ref=f4e137]:
                - generic [ref=f4e138]:
                  - text: admin_sauce
                  - button "Copy password for admin_user" [ref=f4e139]
              - cell "Admin view" [ref=f4e143]
  - alert [ref=f4e144]
  - button "Send feedback or report an issue" [ref=f4e145] [cursor=pointer]
```