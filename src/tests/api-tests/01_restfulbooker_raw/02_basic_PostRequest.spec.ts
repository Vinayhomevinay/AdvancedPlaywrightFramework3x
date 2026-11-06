import { test, expect } from '@playwright/test';
import { logger } from '@utils/logger';
import { request } from 'node:http';


test(' testing the create booking api', async ({ request }) => {
    process.env.TTA_ENV = 'api';
    const URLBase = process.env.API_BASE_URL;
    console.log(URLBase);

    const payload = {
        firstname: "Jim",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2026-12-01",
            checkout: "2026-12-05"
        },
        additionalneeds: "Breakfast"
    }

    const headers = {
        "Content-Type": "application/json",
        "Accept": "application/json",
    }



    const responseData = await request.post(`${URLBase}/booking`, {
        headers,
        data: payload,

    });

   expect(responseData.status()).toBe(200);
   const data = await responseData.json();
   logger.info(`Response is set: ${JSON.stringify(data)}`);
        expect(data.bookingid).toBeTruthy();
        expect(data.booking.firstname).toBe(payload.firstname);
        expect(data.booking.lastname).toBe(payload.lastname);
        expect(data.booking.bookingdates.checkin).toBe(payload.bookingdates.checkin);
        logger.info(`Created booking id: ${data.bookingid}`);





});