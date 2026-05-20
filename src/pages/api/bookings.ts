import type { APIRoute } from 'astro';
import { BookingError, createBooking } from '@/lib/booking/service';

export const POST: APIRoute = async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'JSON inválido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { booking, accessToken } = await createBooking(body);
    return new Response(JSON.stringify({ booking, access_token: accessToken }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e) {
    if (e instanceof BookingError) {
      const status = e.code === 'NO_CAPACITY' ? 409 : e.code === 'VALIDATION' ? 400 : 404;
      return new Response(JSON.stringify({ error: e.message, code: e.code }), {
        status,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    console.error(e);
    return new Response(JSON.stringify({ error: 'Error interno' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
