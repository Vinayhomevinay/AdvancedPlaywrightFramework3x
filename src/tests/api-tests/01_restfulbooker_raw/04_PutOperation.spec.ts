import { test, expect } from '@playwright/test';
import { logger } from '@utils/logger';


test.describe('Testing the Put Operation with a combo of authtoken and create', async () => {



    test('Perform the test', async ({ request }) => {

        const headers = {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        };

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
        };

        let token = '';
        let bookingId = 0;
        process.env.TTA_ENV = 'api';
        const URLBase = process.env.API_BASE_URL;
        await test.step('Step 1:Performing an auth token', async () => {
            const responseData = await request.post(`${URLBase}/auth`, {
                headers,
                data: {
                    username: 'admin',
                    password: 'password123',
                }
            });

            expect(responseData.status()).toBe(200);
            const data = await responseData.json();
            token = data.token;
            expect(token).toBeTruthy();
            logger.info('Created auth token for PUT booking flow');


        });


        await test.step('Step 2: create a booking', async () => {

            const responseData = await request.post(`${URLBase}/booking`, {
                headers,
                data: payload
            });
            expect(responseData.status()).toBe(200);
            const data = await responseData.json();
            bookingId = data.bookingid;
            expect(bookingId).toBeTruthy();
            logger.info(`Created booking id for update: ${bookingId}`);


        });


       await  test.step('Step 3: Put operation in progress', async () => {
            const responseData = await request.put(`${URLBase}/booking/${bookingId}`, {

                headers: {
                    ...headers,
                    Cookie: `token=${token}`
                },

                data: payload

            });
            const data = await responseData.json();
            expect(responseData.status()).toBe(200);
            expect(data.firstname).toBe(payload.firstname);
            expect(data.lastname).toBe(payload.lastname);
            logger.info(`Updated booking id ${bookingId}: ${data.firstname} ${data.lastname}`);



        });




    });





});

