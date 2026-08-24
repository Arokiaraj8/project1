# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Alert.spec.js >> Alert Handling
- Location: tests\Alert.spec.js:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@onclick="confirmbox()"]')
    - locator resolved to <button onclick="confirmbox()" class="btn btn-primary">click the button to display a confirm box </button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    46 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: http://www.automationtesting.in
      - heading [level=1] [ref=e10]: Automation Demo Site
    - navigation [ref=e11]:
      - list [ref=e14]:
        - listitem [ref=e15]:
          - link [ref=e16] [cursor=pointer]:
            - /url: Index.html
            - text: Home
        - listitem [ref=e17]:
          - link [ref=e18] [cursor=pointer]:
            - /url: Register.html
            - text: Register
        - listitem [ref=e19]:
          - link [ref=e20] [cursor=pointer]:
            - /url: WebTable.html
            - text: WebTable
        - listitem [ref=e21]:
          - link [ref=e22] [cursor=pointer]:
            - /url: SwitchTo.html
            - text: SwitchTo
          - generic [ref=e23]: 
        - listitem [ref=e24]:
          - link [ref=e25] [cursor=pointer]:
            - /url: Widgets.html
            - text: Widgets
          - generic [ref=e26]: 
        - listitem [ref=e27]:
          - link [ref=e28] [cursor=pointer]:
            - /url: Interactions.html
            - text: Interactions
          - generic [ref=e29]: 
        - listitem [ref=e30]:
          - link [ref=e31] [cursor=pointer]:
            - /url: SwitchTo.html
            - text: Video
          - generic [ref=e32]: 
        - listitem [ref=e33]:
          - link [ref=e34] [cursor=pointer]:
            - /url: WYSIWYG.html
            - text: WYSIWYG
          - generic [ref=e35]: 
        - listitem [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: "#"
            - text: More
          - generic [ref=e38]: 
        - listitem [ref=e39]:
          - link [ref=e40] [cursor=pointer]:
            - /url: http://practice.automationtesting.in/
            - text: Practice Site
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link [ref=e48]:
          - /url: "#OKTab"
          - text: Alert with OK
      - listitem [ref=e49]:
        - link [ref=e50] [cursor=pointer]:
          - /url: "#CancelTab"
          - text: Alert with OK & Cancel
      - listitem [ref=e51]:
        - link [ref=e52] [cursor=pointer]:
          - /url: "#Textbox"
          - text: Alert with Textbox
    - button [ref=e54] [cursor=pointer]: "click the button to display an alert box:"
  - generic [ref=e56]:
    - insertion [ref=e59]:
      - generic [ref=e62]:
        - heading [level=2] [ref=e64]: Discover more
        - link [ref=e65] [cursor=pointer]:
          - generic [ref=e66]: Technical Reference
        - link [ref=e70] [cursor=pointer]:
          - generic [ref=e71]: Automation testing tools
        - link [ref=e75] [cursor=pointer]:
          - generic [ref=e76]: Selenium automation guide
        - link [ref=e80] [cursor=pointer]:
          - generic [ref=e81]: Workflow automation solutions
        - link [ref=e85] [cursor=pointer]:
          - generic [ref=e86]: Web design templates
        - link [ref=e90] [cursor=pointer]:
          - generic [ref=e91]: Test automation consulting
        - link [ref=e95] [cursor=pointer]:
          - generic [ref=e96]: Automation training platform
        - link [ref=e100] [cursor=pointer]:
          - generic [ref=e101]: Web application testing
    - insertion [ref=e107]:
      - generic [ref=e110]:
        - heading [level=2] [ref=e112]: Discover more
        - link [ref=e113] [cursor=pointer]:
          - generic [ref=e114]: Programming
        - link [ref=e118] [cursor=pointer]:
          - generic [ref=e119]: Interactive website elements
        - link [ref=e123] [cursor=pointer]:
          - generic [ref=e124]: Development Tools
        - link [ref=e128] [cursor=pointer]:
          - generic [ref=e129]: Software
        - link [ref=e133] [cursor=pointer]:
          - generic [ref=e134]: UI testing software
        - link [ref=e138] [cursor=pointer]:
          - generic [ref=e139]: Web application testing
        - link [ref=e143] [cursor=pointer]:
          - generic [ref=e144]: Input Devices
        - link [ref=e148] [cursor=pointer]:
          - generic [ref=e149]: Factory Automation
    - insertion [ref=e155]:
      - generic [ref=e158]:
        - heading [level=2] [ref=e160]: Discover more
        - link [ref=e161] [cursor=pointer]:
          - generic [ref=e162]: Software testing courses
        - link [ref=e166] [cursor=pointer]:
          - generic [ref=e167]: Input Devices
        - link [ref=e171] [cursor=pointer]:
          - generic [ref=e172]: Manual testing services
        - link [ref=e176] [cursor=pointer]:
          - generic [ref=e177]: UI testing software
        - link [ref=e181] [cursor=pointer]:
          - generic [ref=e182]: Software quality assurance
        - link [ref=e186] [cursor=pointer]:
          - generic [ref=e187]: Factory Automation
        - link [ref=e191] [cursor=pointer]:
          - generic [ref=e192]: Internet & Telecom
        - link [ref=e196] [cursor=pointer]:
          - generic [ref=e197]: Website development services
    - insertion [ref=e203]:
      - generic [ref=e206]:
        - heading [level=2] [ref=e208]: Discover more
        - link [ref=e209] [cursor=pointer]:
          - generic [ref=e210]: Website development services
        - link [ref=e214] [cursor=pointer]:
          - generic [ref=e215]: Internet & Telecom
        - link [ref=e219] [cursor=pointer]:
          - generic [ref=e220]: Software quality assurance
        - link [ref=e224] [cursor=pointer]:
          - generic [ref=e225]: Workflow automation solutions
        - link [ref=e229] [cursor=pointer]:
          - generic [ref=e230]: Development Tools
        - link [ref=e234] [cursor=pointer]:
          - generic [ref=e235]: Test automation consulting
        - link [ref=e239] [cursor=pointer]:
          - generic [ref=e240]: Software
        - link [ref=e244] [cursor=pointer]:
          - generic [ref=e245]: Manual testing services
    - contentinfo [ref=e250]:
      - generic [ref=e252]:
        - generic [ref=e253]:
          - text: "\"@ 2016\""
          - link [ref=e254] [cursor=pointer]:
            - /url: "#"
            - text: Automation Testing
          - text: "\"All Rights Reserved.\""
        - generic [ref=e255]:
          - link [ref=e256] [cursor=pointer]:
            - /url: https://www.facebook.com/automationtesting2016/
            - generic [ref=e257]: 
          - link [ref=e258] [cursor=pointer]:
            - /url: https://twitter.com/krishnasakinala
            - generic [ref=e259]: 
          - link [ref=e260] [cursor=pointer]:
            - /url: https://www.linkedin.com/nhome/?trk=hb_signin
            - generic [ref=e261]: 
          - link [ref=e262] [cursor=pointer]:
            - /url: https://plus.google.com/105286300926085335367
            - generic [ref=e263]: 
          - link [ref=e264] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCmQRa3pWM9zsB474URz8ESg
            - generic [ref=e265]: 
```

# Test source

```ts
  1  | 
  2  | //simple alert
  3  | import {test} from '@playwright/test'
  4  | test('Alert Handling', async ({page}) => {
  5  | await page.goto('https://demo.automationtesting.in/Alerts.html')
  6  | 
  7  | //simple alert
  8  | 
  9  | await page.once('dialog', async (dialog) => {
  10 |     await dialog.accept()
  11 |     console.log("Simple Alert:", dialog.message())
  12 | })
  13 | 
  14 | await page.locator('//button[@onclick="alertbox()"]').click()
  15 | 
  16 | 
  17 | //confirmation alert
  18 | 
  19 | 
  20 | await page.locator('(//a[@class="analystic"])[2]').click()
  21 | await page.once('dialog', async(dialog) => {
  22 |     await dialog.dismiss()
  23 |     console.log("confirmation alert:", dialog.message())
  24 |     })
  25 | 
> 26 | await page.locator('//button[@onclick="confirmbox()"]').click()
     |                                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  27 | 
  28 | 
  29 | 
  30 | //Prompt alert
  31 | 
  32 | await page.locator('(//a[@class="analystic"])[3]').click()
  33 | await page.once('dialog', async(dialog) => {
  34 | await dialog.accept("Hi Buddy")
  35 | console.log("prompt alert:", dialog.message())
  36 | })
  37 | // await page.pause()
  38 | await page.locator('//button[@onclick="promptbox()"]').click()
  39 | await page.waitForTimeout(3000)
  40 | })
  41 | 
  42 | //Practice
  43 | 
  44 | /*import {test} from '@playwrught/test'
  45 | test "validate", async({page}) => {
  46 |    await page.goto ('url')
  47 | 
  48 |    await page.once ('dialog', async(dialog) => {
  49 |     await dialog.accept()
  50 |     console.log("simple alert", dialog.message())
  51 |    })
  52 |    await page.locator('').click()
  53 |    
  54 | }*/
```