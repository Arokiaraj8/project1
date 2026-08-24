
import {test} from '@playwright/test'
import { LoginPage } from '../page/Login'
//import { SearchHotel } from '../page/SearchHotel'

test('Page Object Model', async({page}) =>{
    const login = new LoginPage(page)
    const details = new SearchHotel(page)

    await login.visitUrl()
    await login.enterUsername()
    await login.enterPassword()
    await login.buttonClick()


    /*await details.visitUrl()
    await details.selectLocation()
    await details.selectHotels()
    await details.selectRoomType()
    await details.selectNoofRooms()
    await details.selectadultsPerRoom()
    await details.selectchildrenPerRoom()
    await details.buttonClick()*/



})


