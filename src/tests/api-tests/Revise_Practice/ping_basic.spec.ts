import { test, expect } from '@playwright/test';
import { logger } from '@utils/logger';


test('Basic ping test', async ({ request }) => {
    const baseURL = process.env.API_BASE_URL;

    const responseData = await request.get(`${baseURL}/ping`);
    expect(responseData.status()).toBe(201);


});

test('create booking', async ({ request }) => {
    const baseURL = process.env.API_BASE_URL;
    const payload = {
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2026-12-01",
            "checkout": "2026-12-05"
        },
        "additionalneeds": "Breakfast"
    };
    const headers={
        'Accept':'application/json',
        'Content-Type':'application/json'

    };

    const responseData= await request.post(`${baseURL}/booking`,{
        data:payload,headers,} );
    
    expect (responseData.status()).toBe(200);
    const data = await responseData.json();
    expect(data.booking.firstname).toBe(payload.firstname);    


});

