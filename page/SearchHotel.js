
export class SearchHotel {
    constructor (page){
        this.page = page
        this.location = page.locator('//select[@id="location"]')
        this.hotels = page.locator('//select[@id="hotels"]')
        this.roomType = page.locator('//select[@id="room_type"]')
        this.noofRooms = page.locator('//select[@id="room_nos"]')
        this.adultsPerRoom = page.locator('//select[@id="adult_room"]')
        this.childrenPerRoom = page.locator('//select[@id="child_room"]')
        this.search = page.locator('//input[@id="Submit"]')


    }

    async visitUrl(){
        await this.page.goto('https://adactinhotelapp.com/SearchHotel.php')
    }

    async selectLocation(){
        await this.location.selectOption({index:5})
    } 

    async selectHotels(){
        await this.hotels.selectOption({index:3})
    }

    async selectRoomType(){
        await this.roomType.selectOption({index:4})
    }

    async selectNoofRooms(){
        await this.noofRooms.selectOption({index:3})
    }

    async selectadultsPerRoom(){
        await this.adultsPerRoom.selectOption({index:2})
    }

    async selectchildrenPerRoom(){
        await this.childrenPerRoom.selectOption({index:2})
    }

    async buttonClick(){
        await this.search.click()

    }



}