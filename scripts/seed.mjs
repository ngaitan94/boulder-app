import postgres from 'postgres';
import { randomUUID } from 'node:crypto';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Define DATABASE_URL (cadena de conexión Supabase Postgres).');
  process.exit(1);
}

const sql = postgres(url, { ssl: 'require', prepare: false });

const [{ count }] = await sql`SELECT COUNT(*)::int as count FROM activities`;
if (count > 0) {
  console.log('Ya hay datos.');
  await sql.end();
  process.exit(0);
}

const activities = [
  {
    id: randomUUID(),
    name: 'Boulder guiado adultos',
    description: 'Sesión guiada en sala de boulder para mayores de 14 años.',
    duration: 90,
    max: 8,
    min_age: 14,
    max_age: null,
    age_group: 'adult',
  },
  {
    id: randomUUID(),
    name: 'Iniciación niños 6-12',
    description: 'Primera experiencia de escalada con monitor.',
    duration: 60,
    max: 6,
    min_age: 6,
    max_age: 12,
    age_group: 'child',
  },
  {
    id: randomUUID(),
    name: 'Sesión familiar',
    description: 'Actividad mixta para familias con niños desde 6 años.',
    duration: 90,
    max: 10,
    min_age: 6,
    max_age: null,
    age_group: 'family',
  },
];

for (const a of activities) {
  await sql`
    INSERT INTO activities (
      id, name, description, duration_minutes, max_participants,
      min_age, max_age, age_group, active
    )
    VALUES (
      ${a.id}, ${a.name}, ${a.description}, ${a.duration}, ${a.max},
      ${a.min_age}, ${a.max_age}, ${a.age_group}, true
    )
  `;
}

const now = new Date();
for (let day = 1; day <= 14; day++) {
  const d = new Date(now);
  d.setDate(d.getDate() + day);
  for (const a of activities) {
    for (const hour of [10, 12, 16, 18]) {
      const slotDate = new Date(d);
      slotDate.setHours(hour, 0, 0, 0);
      if (slotDate.getDay() === 0) continue;
      await sql`
        INSERT INTO time_slots (
          id, activity_id, starts_at, capacity_total, capacity_remaining, active
        )
        VALUES (
          ${randomUUID()}, ${a.id}, ${slotDate.toISOString()}::timestamptz,
          ${a.max}, ${a.max}, true
        )
      `;
    }
  }
}

console.log('Seed OK');
await sql.end();
