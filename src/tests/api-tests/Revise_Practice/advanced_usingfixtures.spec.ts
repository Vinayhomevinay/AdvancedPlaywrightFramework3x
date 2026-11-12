import { BookingApi } from '@api/BookingApi';
import { test, expect } from '@fixtures/booker.fixtures';
import { buildBookingFromGenerator } from '@testdata/booking.data';

test('test using the actual fixtures', async ({ bookingApi }) => {
  let bookingId: number;

  const responseData = await bookingApi.createBooking(
    buildBookingFromGenerator({ firstname: 'Vinay', depositpaid: true }),
  );

  expect(responseData.booking.firstname).toBe('Vinay');
  expect(responseData.booking.depositpaid).toBe(true);
  bookingId = responseData.bookingid;
  console.log(responseData.booking.lastname);

});


test('Check the ping health',async({bookingApi})=>{
  
    const responseData= await bookingApi.healthcheck();
    console.log(responseData);



});