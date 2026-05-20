import type { APIRoute } from 'astro';
import { listBookingsForDate } from '@/lib/booking/service';
import { isValidDateParam } from '@/lib/security';

export const GET: APIRoute = async ({ url }) => {
  const date = url.searchParams.get('date') ?? new Date().toISOString().slice(0, 10);
  if (!isValidDateParam(date)) {
    return new Response(JSON.stringify({ error: 'date inválida' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  return new Response(JSON.stringify({ bookings: await listBookingsForDate(date) }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
