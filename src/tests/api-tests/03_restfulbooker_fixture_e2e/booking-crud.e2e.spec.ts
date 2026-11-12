import {test,expect} from '@fixtures/booker.fixtures';
import { buildBookingFromGenerator } from '@testdata/booking.data';

test.describe.serial('@e2e @p0 Level3 -Booking lifecycle',()=>{
    let bookingId:number;
    test('create a booking',async({bookingApi})=>{
        const{bookingid,booking}=await bookingApi.createBooking(
            buildBookingFromGenerator({firstname: 'E2E', totalprice: 125 }),
        );
        expect(bookingid).toBeGreaterThan(0);
        expect (booking.firstname).toBe('E2E');
        expect(booking.totalprice).toBe(125);
        bookingId = bookingid;
    });

    test('update the booking',async({bookingApi})=>{
        const updated=await bookingApi.updateBooking(bookingId,
            buildBookingFromGenerator({firstname: 'E2E', lastname: 'Updated',totalprice: 950 }),
        );
        expect(updated).toMatchObject({ lastname: 'Updated', totalprice: 950 });
        expect((await bookingApi.getBooking(bookingId)).lastname).toBe('Updated');
    });
})