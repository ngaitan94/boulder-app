import { randomBytes, randomUUID } from 'node:crypto';
import postgres from 'postgres';
import { z } from 'zod';

let sql = null;
function getDatabaseUrl() {
  const url = typeof process !== "undefined" && process.env.DATABASE_URL || undefined                            ;
  if (!url) {
    throw new Error("DATABASE_URL no está configurada");
  }
  return url;
}
function getSql() {
  if (sql) return sql;
  sql = postgres(getDatabaseUrl(), {
    ssl: "require",
    prepare: false,
    max: 10
  });
  return sql;
}

const createBookingSchema = z.object({
  time_slot_id: z.string().uuid(),
  booking_type: z.enum(["adult", "minor"]),
  contact_name: z.string().min(2).max(120),
  contact_email: z.string().email(),
  contact_phone: z.string().max(30).optional(),
  guardian_name: z.string().max(120).optional(),
  guardian_email: z.string().email().optional(),
  consent_accepted: z.literal(true),
  participants: z.array(z.object({
    full_name: z.string().min(2).max(120),
    birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    is_minor: z.boolean()
  })).min(1).max(10)
}).superRefine((data, ctx) => {
  if (data.booking_type === "minor") {
    if (!data.guardian_name) ctx.addIssue({ code: "custom", path: ["guardian_name"], message: "Nombre del tutor requerido" });
    if (!data.guardian_email) ctx.addIssue({ code: "custom", path: ["guardian_email"], message: "Email del tutor requerido" });
    const hasMinor = data.participants.some((p) => p.is_minor);
    if (!hasMinor) ctx.addIssue({ code: "custom", path: ["participants"], message: "Debe incluir al menos un menor" });
  }
  if (data.booking_type === "adult") {
    const allAdults = data.participants.every((p) => !p.is_minor);
    if (!allAdults) ctx.addIssue({ code: "custom", path: ["participants"], message: "Reserva adulto: participantes no deben ser menores" });
  }
});

class BookingError extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
    this.name = "BookingError";
  }
}
function mapActivity(row) {
  return {
    ...row,
    active: row.active ? 1 : 0
  };
}
function mapSlot(row) {
  return {
    ...row,
    starts_at: row.starts_at instanceof Date ? row.starts_at.toISOString() : String(row.starts_at),
    active: row.active ? 1 : 0
  };
}
function mapBooking(row) {
  return {
    ...row,
    consent_accepted: row.consent_accepted ? 1 : 0,
    created_at: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
    cancelled_at: row.cancelled_at == null ? null : row.cancelled_at instanceof Date ? row.cancelled_at.toISOString() : String(row.cancelled_at)
  };
}
function mapParticipant(row) {
  return {
    ...row,
    birth_date: row.birth_date == null ? null : String(row.birth_date).slice(0, 10),
    is_minor: row.is_minor ? 1 : 0
  };
}
async function listActivities(activeOnly = true) {
  const sql = getSql();
  const rows = activeOnly ? await sql`SELECT * FROM activities WHERE active = true ORDER BY name` : await sql`SELECT * FROM activities ORDER BY name`;
  return rows.map((r) => mapActivity(r));
}
async function getActivity(id) {
  const sql = getSql();
  const rows = await sql`SELECT * FROM activities WHERE id = ${id}`;
  const row = rows[0];
  return row ? mapActivity(row) : void 0;
}
async function listAvailableSlots(activityId, date) {
  const sql = getSql();
  const rows = date ? await sql`
        SELECT s.*, a.name as activity_name
        FROM time_slots s
        JOIN activities a ON a.id = s.activity_id
        WHERE s.activity_id = ${activityId}
          AND s.active = true
          AND s.capacity_remaining > 0
          AND s.starts_at > NOW()
          AND s.starts_at::date = ${date}::date
        ORDER BY s.starts_at
      ` : await sql`
        SELECT s.*, a.name as activity_name
        FROM time_slots s
        JOIN activities a ON a.id = s.activity_id
        WHERE s.activity_id = ${activityId}
          AND s.active = true
          AND s.capacity_remaining > 0
          AND s.starts_at > NOW()
        ORDER BY s.starts_at
      `;
  return rows.map((r) => mapSlot(r));
}
function ageFromBirthDate(birthDate) {
  const born = new Date(birthDate);
  const today = /* @__PURE__ */ new Date();
  let age = today.getFullYear() - born.getFullYear();
  const m = today.getMonth() - born.getMonth();
  if (m < 0 || m === 0 && today.getDate() < born.getDate()) age--;
  return age;
}
async function createBooking(input) {
  const parsed = createBookingSchema.safeParse(input);
  if (!parsed.success) {
    throw new BookingError(parsed.error.errors.map((e) => e.message).join("; "), "VALIDATION");
  }
  const data = parsed.data;
  const sql = getSql();
  const slotRows = await sql`
    SELECT activity_id FROM time_slots WHERE id = ${data.time_slot_id}
  `;
  const slotRow = slotRows[0];
  if (!slotRow) throw new BookingError("Franja no encontrada", "SLOT_NOT_FOUND");
  const activity = await getActivity(slotRow.activity_id);
  if (!activity) throw new BookingError("Actividad no encontrada", "SLOT_NOT_FOUND");
  for (const p of data.participants) {
    if (p.birth_date && activity.min_age != null) {
      const age = ageFromBirthDate(p.birth_date);
      if (age < activity.min_age) {
        throw new BookingError(`Edad mínima: ${activity.min_age} años`, "VALIDATION");
      }
    }
    if (p.birth_date && activity.max_age != null) {
      const age = ageFromBirthDate(p.birth_date);
      if (age > activity.max_age) {
        throw new BookingError(`Edad máxima: ${activity.max_age} años`, "VALIDATION");
      }
    }
  }
  const accessToken = randomBytes(24).toString("hex");
  const bookingId = randomUUID();
  const now = (/* @__PURE__ */ new Date()).toISOString();
  try {
    await sql.begin(async (tx) => {
      const slots = await tx`
        SELECT * FROM time_slots WHERE id = ${data.time_slot_id} AND active = true
      `;
      if (!slots[0]) throw new BookingError("Franja no disponible", "SLOT_NOT_FOUND");
      const updated = await tx`
        UPDATE time_slots
        SET capacity_remaining = capacity_remaining - 1
        WHERE id = ${data.time_slot_id} AND capacity_remaining > 0
        RETURNING id
      `;
      if (updated.length === 0) throw new BookingError("Cupo agotado", "NO_CAPACITY");
      await tx`
        INSERT INTO bookings (
          id, time_slot_id, status, booking_type, contact_name, contact_email, contact_phone,
          guardian_name, guardian_email, consent_accepted, access_token, created_at
        )
        VALUES (
          ${bookingId},
          ${data.time_slot_id},
          'confirmed',
          ${data.booking_type},
          ${data.contact_name},
          ${data.contact_email},
          ${data.contact_phone ?? null},
          ${data.guardian_name ?? null},
          ${data.guardian_email ?? null},
          true,
          ${accessToken},
          ${now}::timestamptz
        )
      `;
      for (const p of data.participants) {
        await tx`
          INSERT INTO participants (id, booking_id, full_name, birth_date, is_minor)
          VALUES (
            ${randomUUID()},
            ${bookingId},
            ${p.full_name},
            ${p.birth_date ?? null},
            ${p.is_minor}
          )
        `;
      }
    });
  } catch (e) {
    if (e instanceof BookingError) throw e;
    throw e;
  }
  const rows = await sql`SELECT * FROM bookings WHERE id = ${bookingId}`;
  const booking = mapBooking(rows[0]);
  return { booking, accessToken };
}
async function getBookingByToken(token) {
  const sql = getSql();
  const bookingRows = await sql`SELECT * FROM bookings WHERE access_token = ${token}`;
  const bookingRow = bookingRows[0];
  if (!bookingRow) return null;
  const booking = mapBooking(bookingRow);
  const slotRows = await sql`
    SELECT s.*, a.name as activity_name, a.duration_minutes
    FROM time_slots s
    JOIN activities a ON a.id = s.activity_id
    WHERE s.id = ${booking.time_slot_id}
  `;
  const slot = slotRows[0] ? {
    ...mapSlot(slotRows[0]),
    duration_minutes: slotRows[0].duration_minutes
  } : null;
  const participants = await sql`
    SELECT * FROM participants WHERE booking_id = ${booking.id}
  `;
  return {
    booking,
    slot,
    participants: participants.map((p) => mapParticipant(p))
  };
}
async function cancelBooking(token, by) {
  const sql = getSql();
  const rows = await sql`
    SELECT * FROM bookings WHERE access_token = ${token} AND status = 'confirmed'
  `;
  const row = rows[0];
  if (!row) throw new BookingError("Reserva no encontrada", "NOT_FOUND");
  const booking = mapBooking(row);
  const status = "cancelled_by_user";
  await sql.begin(async (tx) => {
    await tx`
      UPDATE bookings
      SET status = ${status}, cancelled_at = ${(/* @__PURE__ */ new Date()).toISOString()}::timestamptz
      WHERE id = ${booking.id}
    `;
    await tx`
      UPDATE time_slots
      SET capacity_remaining = capacity_remaining + 1
      WHERE id = ${booking.time_slot_id}
    `;
  });
}
async function listBookingsForDate(date) {
  const sql = getSql();
  const rows = await sql`
    SELECT b.*, s.starts_at, a.name as activity_name
    FROM bookings b
    JOIN time_slots s ON s.id = b.time_slot_id
    JOIN activities a ON a.id = s.activity_id
    WHERE s.starts_at::date = ${date}::date
    ORDER BY s.starts_at, b.created_at
  `;
  return rows.map((r) => {
    const row = r;
    return {
      ...mapBooking(row),
      starts_at: row.starts_at instanceof Date ? row.starts_at.toISOString() : String(row.starts_at),
      activity_name: row.activity_name
    };
  });
}

export { BookingError as B, createBooking as a, listAvailableSlots as b, cancelBooking as c, listBookingsForDate as d, getBookingByToken as g, listActivities as l };
