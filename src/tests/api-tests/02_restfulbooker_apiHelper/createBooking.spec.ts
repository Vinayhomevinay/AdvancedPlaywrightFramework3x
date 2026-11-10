import{test,expect} from '@playwright/test';
import{createLogger, logger} from '@utils/logger';
import { ApiHelper } from '@utils/apiHelper';   


const log=createLogger('Create Booking');
interface CreateBookingResponse {
    bookingid: number;
    booking: BookingPayload;
}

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

const URLBase = process.env.API_BASE_URL;

test.describe('Performing create booking using API helper',async()=>{

test('Post/Create Booking using data ',async({request})=>{
    const api=new ApiHelper(request);
    const payload: BookingPayload = {
            firstname: 'Helper',
            lastname: 'Creator',
            totalprice: 640,
            depositpaid: false,
            bookingdates: { checkin: '2026-04-01', checkout: '2026-04-10' },
            additionalneeds: 'Breakfast',
        };

        let body: CreateBookingResponse;
        await test.step('create booking',async()=>{
            log.info(`Step 1: POST /booking for ${payload.firstname} ${payload.lastname} (price ${payload.totalprice})`);
            const responseData= await api.post(`${URLBase}/booking`,payload);
            log.info(`Step 1: server responded with status ${responseData.status()}`); 
            expect(api.isSuccess(responseData)).toBe(true);
            body = await api.parseJsonResponse<CreateBookingResponse>(responseData);
            
        } );

        await test.step('verify booking data is correct',async()=>{
            log.info(`Step 2: verifying booking id ${body.bookingid} echoes the payload`);
            expect(body.bookingid).toBeGreaterThan(0);
            expect(body.booking.firstname).toBe(payload.firstname);
            expect(body.booking.totalprice).toBe(payload.totalprice);
            log.info(`Step 2: booking ${body.bookingid} verified OK`);

        });


    


});

});

