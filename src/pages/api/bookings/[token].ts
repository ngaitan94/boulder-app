import type { APIRoute } from 'astro';
import { BookingError, cancelBooking, getBookingByToken } from '@/lib/booking/service';
import { isValidAccessToken } from '@/lib/security';

export const GET: APIRoute = async ({ params }) => {
  const token = params.token ?? '';
  if (!isValidAccessToken(token)) {
    return new Response(JSON.stringify({ error: 'Código inválido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const data = await getBookingByToken(token);
  if (!data) {
    return new Response(JSON.stringify({ error: 'No encontrada' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
};

export const DELETE: APIRoute = async ({ params }) => {
  const token = params.token ?? '';
  if (!isValidAccessToken(token)) {
    return new Response(JSON.stringify({ error: 'Código inválido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  try {
    await cancelBooking(token, 'user');
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e) {
    if (e instanceof BookingError) {
      return new Response(JSON.stringify({ error: e.message }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ error: 'Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
