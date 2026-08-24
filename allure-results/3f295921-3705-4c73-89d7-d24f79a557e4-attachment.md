# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Adactin.spec.js >> Page Object Model
- Location: tests\Adactin.spec.js:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//select[@id="location"]')

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - table [ref=f2e2]:
    - rowgroup [ref=f2e3]:
      - row [ref=f2e4]:
        - cell [ref=f2e5]:
          - img "AdactIn Group" [ref=f2e6]
        - cell [ref=f2e7]:
          - 'img "Adactin Group: Hotel Reservation System" [ref=f2e8]'
      - row [ref=f2e9]:
        - cell [ref=f2e10]
  - table [ref=f2e11]:
    - rowgroup [ref=f2e12]:
      - row [ref=f2e13]:
        - cell [ref=f2e14]:
          - paragraph [ref=f2e15]: Adactin Launches The Adactin Hotel App!
          - table [ref=f2e16]:
            - rowgroup [ref=f2e17]:
              - row [ref=f2e18]:
                - cell [ref=f2e19]:
                  - img "Hotel Image 3" [ref=f2e20]
              - row [ref=f2e21]:
                - cell "The best Free learning platform for Software Testing Now available to download for free on IOS and Android." [ref=f2e22]: The best Free learning platform for Software TestingNow available to download for free on IOS and Android.
          - table [ref=f2e23]:
            - rowgroup [ref=f2e24]:
              - row [ref=f2e25]:
                - cell [ref=f2e26]:
                  - link [ref=f2e27] [cursor=pointer]:
                    - /url: https://testflight.apple.com/join/Ai3nVPMD
                - cell [ref=f2e29]:
                  - link [ref=f2e30] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.adactin.education.hotelbooking
        - cell [ref=f2e32]:
          - table [ref=f2e34]:
            - rowgroup [ref=f2e35]:
              - row [ref=f2e36]:
                - cell "Existing User Login - Build 1" [ref=f2e37]
              - row [ref=f2e38]:
                - cell "Username" [ref=f2e39]
                - cell [ref=f2e40]:
                  - textbox [ref=f2e41]
              - row [ref=f2e42]:
                - cell "Password" [ref=f2e43]
                - cell [ref=f2e44]:
                  - textbox [ref=f2e45]
              - row [ref=f2e46]:
                - cell [ref=f2e47]
                - cell [ref=f2e48]:
                  - link "Forgot Password?" [ref=f2e50] [cursor=pointer]:
                    - /url: ForgotPassword.php
              - row [ref=f2e51]:
                - cell [ref=f2e52]
                - cell [ref=f2e53]
              - row [ref=f2e54]:
                - cell [ref=f2e55]
                - cell [ref=f2e56]:
                  - button "Login" [ref=f2e57]
              - row [ref=f2e58]:
                - cell [ref=f2e59]:
                  - link "New User Register Here" [ref=f2e60] [cursor=pointer]:
                    - /url: Register.php
          - table [ref=f2e61]:
            - rowgroup [ref=f2e62]:
              - row [ref=f2e63]:
                - cell "Important Note:" [ref=f2e64]
              - row [ref=f2e65]:
                - cell [ref=f2e66]:
                  - text: "Hotel Application has 2 builds:"
                  - list [ref=f2e67]:
                    - listitem [ref=f2e68]:
                      - strong [ref=f2e69]: Build 1
                      - text: Has been developed with known defects. Thus, functional test cases and automation scripts will fail on this build.
                    - listitem [ref=f2e70]:
                      - strong [ref=f2e71]: Build 2
                      - text: Known defects have been fixed. Thus, functional test cases and automation test scripts should pass when executed on this build.
                      - link [ref=f2e72] [cursor=pointer]:
                        - /url: ../HotelAppBuild2
                        - strong [ref=f2e73]: Go to Build 2
              - row [ref=f2e74]:
                - cell [ref=f2e75]:
                  - text: "For any queries/issues please email:"
                  - link "info@adactin.com" [ref=f2e76] [cursor=pointer]:
                    - /url: mailto:info@adactin.com
  - table [ref=f2e77]:
    - rowgroup [ref=f2e78]:
      - row [ref=f2e79]:
        - cell [ref=f2e80]
      - row [ref=f2e81]:
        - cell [ref=f2e82]:
          - text: © 2026 -
          - link "Adactin.com" [ref=f2e83] [cursor=pointer]:
            - /url: http://www.adactin.com
          - text: . All Rights Reserved. Adactin Group Pty. Ltd.
```

# Test source

```ts
  1  | 
  2  | export class SearchHotel {
  3  |     constructor (page){
  4  |         this.page = page
  5  |         this.location = page.locator('//select[@id="location"]')
  6  |         this.hotels = page.locator('//select[@id="hotels"]')
  7  |         this.roomType = page.locator('//select[@id="room_type"]')
  8  |         this.noofRooms = page.locator('//select[@id="room_nos"]')
  9  |         this.adultsPerRoom = page.locator('//select[@id="adult_room"]')
  10 |         this.childrenPerRoom = page.locator('//select[@id="child_room"]')
  11 |         this.search = page.locator('//input[@id="Submit"]')
  12 | 
  13 | 
  14 |     }
  15 | 
  16 |     async visitUrl(){
  17 |         await this.page.goto('https://adactinhotelapp.com/SearchHotel.php')
  18 |     }
  19 | 
  20 |     async selectLocation(){
> 21 |         await this.location.selectOption({index:5})
     |                             ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  22 |     } 
  23 | 
  24 |     async selectHotels(){
  25 |         await this.hotels.selectOption({index:3})
  26 |     }
  27 | 
  28 |     async selectRoomType(){
  29 |         await this.roomType.selectOption({index:4})
  30 |     }
  31 | 
  32 |     async selectNoofRooms(){
  33 |         await this.noofRooms.selectOption({index:3})
  34 |     }
  35 | 
  36 |     async selectadultsPerRoom(){
  37 |         await this.adultsPerRoom.selectOption({index:2})
  38 |     }
  39 | 
  40 |     async selectchildrenPerRoom(){
  41 |         await this.childrenPerRoom.selectOption({index:2})
  42 |     }
  43 | 
  44 |     async buttonClick(){
  45 |         await this.search.click()
  46 | 
  47 |     }
  48 | 
  49 | 
  50 | 
  51 | }
```