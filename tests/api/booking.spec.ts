import { test, expect } from '@playwright/test';
import { BookingApiClient } from '../../utils/apiClient';
import bookingData from '../../test-data/booking.json';

const USERNAME = process.env.API_USERNAME ?? 'admin';
const PASSWORD = process.env.API_PASSWORD ?? 'password123';

// Steps depend on each other (create -> read -> update -> delete), so run them in order
test.describe.serial('Booking API - CRUD flow', () => {
  let api: BookingApiClient;
  let token: string;
  let bookingId: number;

  test.beforeAll(async ({ playwright }) => {
    const request = await playwright.request.newContext({
      baseURL: process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com',
      extraHTTPHeaders: { Accept: 'application/json' },
    });
    api = new BookingApiClient(request);
    token = await api.getToken(USERNAME, PASSWORD);
  });

  test('auth returns a token @smoke', async () => {
    expect(token).toBeTruthy();
  });

  test('create booking @smoke', async () => {
    const response = await api.createBooking(bookingData.newBooking);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.bookingid).toEqual(expect.any(Number));
    expect(body.booking).toMatchObject(bookingData.newBooking);
    bookingId = body.bookingid;
  });

  test('get booking by id @regression', async () => {
    const response = await api.getBooking(bookingId);

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(bookingData.newBooking);
  });

  test('update booking with token @regression', async () => {
    const response = await api.updateBooking(bookingId, bookingData.updatedBooking, token);

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(bookingData.updatedBooking);
  });

  test('partially update booking @regression', async () => {
    const response = await api.partialUpdateBooking(bookingId, { totalprice: 5500 }, token);

    expect(response.status()).toBe(200);
    expect((await response.json()).totalprice).toBe(5500);
  });

  test('update without token is rejected @regression', async () => {
    const response = await api.updateBooking(bookingId, bookingData.updatedBooking, 'invalid-token');

    expect(response.status()).toBe(403);
  });

  test('delete booking @regression', async () => {
    const deleteResponse = await api.deleteBooking(bookingId, token);
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await api.getBooking(bookingId);
    expect(getResponse.status()).toBe(404);
  });
});
