# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Frames.spec.js >> Frame Handling
- Location: tests\Frames.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//iframe[@src="MultipleFrames.html"]').contentFrame().locator('//iframe[@src="SingleFrame.html"]').contentFrame().locator('//input[@type="text"]')
    - locator resolved to <input type="text"/>
    - fill("Hello Buddy")
  - attempting fill action
    2 × waiting for element to be visible, enabled and editable
      - element is not visible
    - retrying fill action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and editable
      - element is not visible
    - retrying fill action
      - waiting 100ms
    51 × waiting for element to be visible, enabled and editable
       - element is not visible
     - retrying fill action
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
  - generic [ref=e41]:
    - generic [ref=e45]:
      - list [ref=e48]:
        - listitem [ref=e49]:
          - link [ref=e50]:
            - /url: "#Single"
            - text: Single Iframe
        - listitem [ref=e51]:
          - link [ref=e52] [cursor=pointer]:
            - /url: "#Multiple"
            - text: Iframe with in an Iframe
      - iframe [ref=e54]: <p>Your browser does not support iframes.</p>:
        - generic [ref=f1e3]:
          - heading "iFrame Demo" [level=5] [ref=f1e4]
          - textbox [ref=f1e7]: Hi Buddy
    - generic [ref=e56]:
      - insertion [ref=e59]:
        - generic [ref=e62]:
          - heading [level=2] [ref=e64]: Discover more
          - link [ref=e65] [cursor=pointer]:
            - generic [ref=e66]: Automation testing courses
          - link [ref=e70] [cursor=pointer]:
            - generic [ref=e71]: Selenium Grid setup
          - link [ref=e75] [cursor=pointer]:
            - generic [ref=e76]: Switching To High-Speed Fiber Internet
          - link [ref=e80] [cursor=pointer]:
            - generic [ref=e81]: Testing Privacy Web Browsers
          - link [ref=e85] [cursor=pointer]:
            - generic [ref=e86]: Software quality assurance
          - link [ref=e90] [cursor=pointer]:
            - generic [ref=e91]: Software testing services
          - link [ref=e95] [cursor=pointer]:
            - generic [ref=e96]: Purchasing Business Productivity Software
          - link [ref=e100] [cursor=pointer]:
            - generic [ref=e101]: Performance testing tools
      - insertion [ref=e107]:
        - generic [ref=e110]:
          - heading [level=2] [ref=e112]: Discover more
          - link [ref=e113] [cursor=pointer]:
            - generic [ref=e114]: Automation consulting services
          - link [ref=e118] [cursor=pointer]:
            - generic [ref=e119]: Test automation tools
          - link [ref=e123] [cursor=pointer]:
            - generic [ref=e124]: Choosing Software Development Tools
          - link [ref=e128] [cursor=pointer]:
            - generic [ref=e129]: Process automation software
          - link [ref=e133] [cursor=pointer]:
            - generic [ref=e134]: Web automation training
          - link [ref=e138] [cursor=pointer]:
            - generic [ref=e139]: Manual testing services
          - link [ref=e143] [cursor=pointer]:
            - generic [ref=e144]: Web application testing
          - link [ref=e148] [cursor=pointer]:
            - generic [ref=e149]: Hiring A Civil Rights Attorney
      - insertion [ref=e155]:
        - generic [ref=e158]:
          - heading [level=2] [ref=e160]: Discover more
          - link [ref=e161] [cursor=pointer]:
            - generic [ref=e162]: Selenium automation framework
          - link [ref=e166] [cursor=pointer]:
            - generic [ref=e167]: Automation demo site
          - link [ref=e171] [cursor=pointer]:
            - generic [ref=e172]: UI testing tools
          - link [ref=e176] [cursor=pointer]:
            - generic [ref=e177]: Studying Professional Ethics Courses
          - link [ref=e181] [cursor=pointer]:
            - generic [ref=e182]: Enrolling In Online Coding Courses
          - link [ref=e186] [cursor=pointer]:
            - generic [ref=e187]: Selenium WebDriver tutorial
          - link [ref=e191] [cursor=pointer]:
            - generic [ref=e192]: Browser compatibility testing
          - link [ref=e196] [cursor=pointer]:
            - generic [ref=e197]: Iframe testing guide
      - insertion [ref=e203]:
        - iframe [ref=e205]
      - generic [ref=e209]:
        - generic [ref=e210]:
          - text: "\"@ 2016\""
          - link [ref=e211] [cursor=pointer]:
            - /url: "#"
            - text: Automation Testing
          - text: "\"All Rights Reserved.\""
        - generic [ref=e212]:
          - link [ref=e213] [cursor=pointer]:
            - /url: https://www.facebook.com/automationtesting2016/
            - generic [ref=e214]: 
          - link [ref=e215] [cursor=pointer]:
            - /url: https://twitter.com/krishnasakinala
            - generic [ref=e216]: 
          - link [ref=e217] [cursor=pointer]:
            - /url: https://www.linkedin.com/nhome/?trk=hb_signin
            - generic [ref=e218]: 
          - link [ref=e219] [cursor=pointer]:
            - /url: https://plus.google.com/105286300926085335367
            - generic [ref=e220]: 
          - link [ref=e221] [cursor=pointer]:
            - /url: https://www.youtube.com/channel/UCmQRa3pWM9zsB474URz8ESg
            - generic [ref=e222]: 
```

# Test source

```ts
  1  | 
  2  | import {test} from '@playwright/test'
  3  | test ('Frame Handling', async({page}) =>{
  4  |     await page.goto('https://demo.automationtesting.in/Frames.html')
  5  | 
  6  |     const singleframe = await page.frameLocator('//iframe[@id="singleframe"]')
  7  |     await singleframe.locator('//input[@type="text"]').fill('Hi Buddy')
  8  |     
  9  |     await page.locator('(//a[@class="analystic"])[2]').click()
  10 |     const outerframe = await page.frameLocator('//iframe[@src="MultipleFrames.html"]')
  11 |     const innerframe = await outerframe.frameLocator('//iframe[@src="SingleFrame.html"]')
> 12 |     await innerframe.locator('//input[@type="text"]').fill("Hello Buddy")
     |                                                       ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  13 | 
  14 | } )
  15 | 
  16 | 
  17 | 
```