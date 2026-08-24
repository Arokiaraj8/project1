# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SearchHotels.spec.js >> Search Hotels
- Location: tests\SearchHotels.spec.js:5:5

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
- generic [active] [ref=e1]:
  - table [ref=e2]:
    - rowgroup [ref=e3]:
      - row [ref=e4]:
        - cell [ref=e5]:
          - img "AdactIn Group" [ref=e6]
        - cell [ref=e7]:
          - 'img "Adactin Group: Hotel Reservation System" [ref=e8]'
      - row [ref=e9]:
        - cell [ref=e10]
  - table [ref=e11]:
    - rowgroup [ref=e12]:
      - row [ref=e13]:
        - cell [ref=e14]:
          - paragraph [ref=e15]: Adactin Launches The Adactin Hotel App!
          - table [ref=e16]:
            - rowgroup [ref=e17]:
              - row [ref=e18]:
                - cell [ref=e19]:
                  - img "Hotel Image 3" [ref=e20]
              - row [ref=e21]:
                - cell "The best Free learning platform for Software Testing Now available to download for free on IOS and Android." [ref=e22]: The best Free learning platform for Software TestingNow available to download for free on IOS and Android.
          - table [ref=e23]:
            - rowgroup [ref=e24]:
              - row [ref=e25]:
                - cell [ref=e26]:
                  - link [ref=e27] [cursor=pointer]:
                    - /url: https://testflight.apple.com/join/Ai3nVPMD
                - cell [ref=e29]:
                  - link [ref=e30] [cursor=pointer]:
                    - /url: https://play.google.com/store/apps/details?id=com.adactin.education.hotelbooking
        - cell [ref=e32]:
          - table [ref=e34]:
            - rowgroup [ref=e35]:
              - row [ref=e36]:
                - cell "Existing User Login - Build 1" [ref=e37]
              - row [ref=e38]:
                - cell "Username" [ref=e39]
                - cell [ref=e40]:
                  - textbox [ref=e41]
              - row [ref=e42]:
                - cell "Password" [ref=e43]
                - cell [ref=e44]:
                  - textbox [ref=e45]
              - row [ref=e46]:
                - cell [ref=e47]
                - cell [ref=e48]:
                  - link "Forgot Password?" [ref=e50] [cursor=pointer]:
                    - /url: ForgotPassword.php
              - row [ref=e51]:
                - cell [ref=e52]
                - cell [ref=e53]
              - row [ref=e54]:
                - cell [ref=e55]
                - cell [ref=e56]:
                  - button "Login" [ref=e57]
              - row [ref=e58]:
                - cell [ref=e59]:
                  - link "New User Register Here" [ref=e60] [cursor=pointer]:
                    - /url: Register.php
          - table [ref=e61]:
            - rowgroup [ref=e62]:
              - row [ref=e63]:
                - cell "Important Note:" [ref=e64]
              - row [ref=e65]:
                - cell [ref=e66]:
                  - text: "Hotel Application has 2 builds:"
                  - list [ref=e67]:
                    - listitem [ref=e68]:
                      - strong [ref=e69]: Build 1
                      - text: Has been developed with known defects. Thus, functional test cases and automation scripts will fail on this build.
                    - listitem [ref=e70]:
                      - strong [ref=e71]: Build 2
                      - text: Known defects have been fixed. Thus, functional test cases and automation test scripts should pass when executed on this build.
                      - link [ref=e72] [cursor=pointer]:
                        - /url: ../HotelAppBuild2
                        - strong [ref=e73]: Go to Build 2
              - row [ref=e74]:
                - cell [ref=e75]:
                  - text: "For any queries/issues please email:"
                  - link "info@adactin.com" [ref=e76] [cursor=pointer]:
                    - /url: mailto:info@adactin.com
  - table [ref=e77]:
    - rowgroup [ref=e78]:
      - row [ref=e79]:
        - cell [ref=e80]
      - row [ref=e81]:
        - cell [ref=e82]:
          - text: © 2026 -
          - link "Adactin.com" [ref=e83] [cursor=pointer]:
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