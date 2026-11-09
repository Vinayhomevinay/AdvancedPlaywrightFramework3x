import { test, expect } from '@playwright/test';
import { logger } from '@utils/logger';

interface BookingPayload {

    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: BookingDates;
    additionalneeds: string;

}

interface BookingDates {
    checkin: string;
    checkout: string;
}

interface AuthTokenResponse {
    token: string;
}

interface CreateBookingResponse {

    bookingid: number;
    booking: BookingPayload;
}

interface BookingFlowState {
    token?: string;
    bookingid?: number;
}


test.describe.serial('Implementing CRUD and interfaces', () => {

    const headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    };

    const payload: BookingPayload = {
        firstname: 'Pramod',
        lastname: 'Dutta',
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: '2018-01-01',
            checkout: '2019-01-01',
        },
        additionalneeds: 'Breakfast',

    };

    const bookingflowstate: BookingFlowState = {};
    process.env.TTA_ENV = 'api';
        const URLBase = process.env.API_BASE_URL;

    test('Describe test running as auth token', async ({ request }) => {

       await  test.step('create token',async()=>{
        

        const responseData= await request.post(`${URLBase}/auth`,{
            headers,
            data:{
                username: process.env.BOOKER_USERNAME,
                password: process.env.BOOKER_PASSWORD,
            },
        });

        expect(responseData.status()).toBe(200);
        const data=await responseData.json() as AuthTokenResponse;
        expect(data.token).toBeTruthy();
        bookingflowstate.token=data.token; 

       });
    });

    test('Create Booking',async({request})=>{

        await test.step('Create Booking',async()=>{

            const responseData= await request.post(`${URLBase}/booking`,{
                headers,
                data:payload,
            });
        expect(responseData.status()).toBe(200);
        const data=await responseData.json() as CreateBookingResponse;
        expect(data.bookingid).toBeTruthy();
        expect(data.booking.firstname).toBe(payload.firstname);
        expect(data.booking.lastname).toBe(payload.lastname);

        bookingflowstate.bookingid=data.bookingid;
        logger.info(`Created booking id for CRUD flow: ${bookingflowstate.bookingid}`);

        });
        
    });

    test('TC#3 @p0 - Update booking', async ({ request }) => {


        await test.step('Update booking', async () => {

            const token = bookingflowstate.token;
            const bookingId = bookingflowstate.bookingid;
            if (!token || !bookingId) {
                throw new Error('Create token and create booking tests must pass before update booking.');
            }

             const responseData = await request.put(`${URLBase}/booking/${bookingId}`, {
                headers: {
                    ...headers,
                    Cookie:`token=${token}`
                },
                data: payload,
            });

            expect(responseData.status()).toBe(200);
            const data = await responseData.json() as BookingPayload;
            expect(data.firstname).toBe(payload.firstname);
            expect(data.lastname).toBe(payload.lastname);

            logger.info(`Updated booking id ${bookingId}: ${data.firstname} ${data.lastname}`);

        });
   });




});
