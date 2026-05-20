import type { APIRoute } from 'astro';
import { listAvailableSlots } from '@/lib/booking/service';
import { isValidDateParam, isValidUuid } from '@/lib/security';

export const GET: APIRoute = async ({ url }) => {
  const activityId = url.searchParams.get('activity_id');
  const date = url.searchParams.get('date') ?? undefined;

  if (!activityId || !isValidUuid(activityId)) {
    return new Response(JSON.stringify({ error: 'activity_id inválido' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (date && !isValidDateParam(date)) {
    return new Response(JSON.stringify({ error: 'date inválida' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const slots = await listAvailableSlots(activityId, date);
  return new Response(JSON.stringify({ slots }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
