import { test, expect, type APIRequestContext } from '@playwright/test';

type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds: string;
};

const newBooking: Booking = {
  firstname: 'Test',
  lastname: 'Guest',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
  additionalneeds: 'Breakfast',
};

async function createBooking(request: APIRequestContext): Promise<number> {
  const response = await request.post('/booking', { data: newBooking });
  expect(response.status()).toBe(200);
  const body = (await response.json()) as { bookingid: number; booking: Booking };
  expect(body.booking).toEqual(newBooking);
  return body.bookingid;
}

async function getToken(request: APIRequestContext): Promise<string> {
  // Public demo credentials from the Restful Booker documentation.
  const response = await request.post('/auth', {
    data: { username: 'admin', password: 'password123' },
  });
  const { token } = (await response.json()) as { token?: string };
  expect(token).toBeTruthy();
  return token!;
}

test.describe('Booking API', () => {
  test('creates a booking and reads it back', async ({ request }) => {
    const id = await createBooking(request);
    const response = await request.get(`/booking/${id}`);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(newBooking);
  });

  test('updates only the fields that are sent', async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);
    const response = await request.patch(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
      data: { totalprice: 200 },
    });
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ ...newBooking, totalprice: 200 });
  });

  test('deleted booking can no longer be found', async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);
    const deleted = await request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
    // This API answers 201 (not the usual 200 or 204) to a successful delete.
    expect(deleted.status()).toBe(201);
    expect((await request.get(`/booking/${id}`)).status()).toBe(404);
  });

  test('rejects an update without a token', async ({ request }) => {
    const id = await createBooking(request);
    const response = await request.patch(`/booking/${id}`, { data: { totalprice: 1 } });
    expect(response.status()).toBe(403);
  });
});
