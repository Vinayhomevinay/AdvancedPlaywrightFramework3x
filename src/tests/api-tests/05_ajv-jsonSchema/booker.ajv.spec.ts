import {test,expect} from '@fixtures/booker.fixtures';
import { buildBookingFromGenerator } from '@testdata/booking.data';
import {JSONPath} from 'jsonpath-plus';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import createBookingSchema from '@testdata/jsonschema/create-booking.schema.json';

// Compile the schema once for the whole file. allErrors reports every broken
// field, not just the first; ajv-formats adds the "date" format the schema uses.
const ajv = new Ajv({ allErrors: true });
addFormats(ajv);
// Use the installed Ajv package; its default draft is 7, so declare that
// dialect for this schema rather than requiring the separate draft-04 package.
const validateCreateBooking =ajv.compile(createBookingSchema);


test.describe.serial('@e2e @p0 Level3 -Booking lifecycle',()=>{
    let bookingId:number;
    
    test('create a booking',async({bookingApi})=>{
        const payload = buildBookingFromGenerator({ firstname: 'E2E', lastname: 'Journey' });
        const response=await bookingApi.createBooking(payload);
        const { bookingid, booking } = response;

        const firstname=JSONPath({path:'$.booking.firstname',json:response,wrap:false});
        const lastname=JSONPath({path:'$.booking.lastname',json:response,wrap:false});
        const totalprice = JSONPath({ path: '$.booking.totalprice', json: response, wrap: false });
        const depositpaid = JSONPath({ path: '$.booking.depositpaid', json: response, wrap: false });
        const checkin = JSONPath({ path: '$.booking.bookingdates.checkin', json: response, wrap: false });
        const checkout = JSONPath({ path: '$.booking.bookingdates.checkout', json: response, wrap: false });
        const additionalneeds = JSONPath({ path: '$.booking.additionalneeds', json: response, wrap: false });
        
        expect(firstname).toBe(payload.firstname);
        expect(lastname).toBe(payload.lastname);
        expect(totalprice).toBe(payload.totalprice);
        expect(depositpaid).toBe(payload.depositpaid);
        expect(checkin).toBe(payload.bookingdates.checkin);
        expect(checkout).toBe(payload.bookingdates.checkout);
        expect(additionalneeds).toBe(payload.additionalneeds);
        expect(bookingid).toBeGreaterThan(0);
        expect (booking.firstname).toBe('E2E');
        bookingId = bookingid;
    });

   
})