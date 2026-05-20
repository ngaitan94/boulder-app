import { z } from 'zod';

export const createBookingSchema = z.object({
  time_slot_id: z.string().uuid(),
  booking_type: z.enum(['adult', 'minor']),
  contact_name: z.string().min(2).max(120),
  contact_email: z.string().email(),
  contact_phone: z.string().max(30).optional(),
  guardian_name: z.string().max(120).optional(),
  guardian_email: z.string().email().optional(),
  consent_accepted: z.literal(true),
  participants: z.array(z.object({
    full_name: z.string().min(2).max(120),
    birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    is_minor: z.boolean(),
  })).min(1).max(10),
}).superRefine((data, ctx) => {
  if (data.booking_type === 'minor') {
    if (!data.guardian_name) ctx.addIssue({ code: 'custom', path: ['guardian_name'], message: 'Nombre del tutor requerido' });
    if (!data.guardian_email) ctx.addIssue({ code: 'custom', path: ['guardian_email'], message: 'Email del tutor requerido' });
    const hasMinor = data.participants.some((p) => p.is_minor);
    if (!hasMinor) ctx.addIssue({ code: 'custom', path: ['participants'], message: 'Debe incluir al menos un menor' });
  }
  if (data.booking_type === 'adult') {
    const allAdults = data.participants.every((p) => !p.is_minor);
    if (!allAdults) ctx.addIssue({ code: 'custom', path: ['participants'], message: 'Reserva adulto: participantes no deben ser menores' });
  }
});
