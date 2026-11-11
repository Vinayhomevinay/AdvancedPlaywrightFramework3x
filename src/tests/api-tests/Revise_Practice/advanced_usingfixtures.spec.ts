import {test,expect} from '@fixtures/booker.fixtures';

test('test using the actual fixtures',async({bookingApi})=>{
    
    const payload={
  "firstname": "John",
  "lastname": "Brown",
  "totalprice": 111,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2026-12-01",
    "checkout": "2026-12-05"
  },
  "additionalneeds": "Breakfast"
};

const responseData= await bookingApi.createBooking(payload);








});