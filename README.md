# Boulder App — Reservas centro de escalada

Aplicación de agendamiento basada en [astro-boillerplate-2026](https://github.com/ngaitan94/astro-boillerplate-2026) con Astro 5, SQLite y panel admin.

## Requisitos

- Node.js 20+

## Instalación

```bash
npm install
cp .env.example .env
npm run db:seed
npm run dev
```

Abre http://localhost:4321

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Inicio |
| `/reservar` | Wizard de reserva (adulto / menor + tutor) |
| `/mis-reservas` | Consulta y cancelación con código |
| `/admin/login` | Panel admin (token en `.env`) |
| `/admin/reservas` | Listado de reservas por fecha |

## Variables de entorno

- `ADMIN_TOKEN` — token para el panel (por defecto `dev-admin-change-me`)
- `TZ` — zona horaria del centro

## API

- `GET /api/slots?activity_id=&date=`
- `POST /api/bookings`
- `GET /api/bookings/:token`
- `DELETE /api/bookings/:token` — cancelación usuario

## Producción

```bash
npm run build
node ./dist/server/entry.mjs
```

Para Postgres/Supabase en producción, sustituir `src/lib/booking/db.ts` por cliente Supabase manteniendo la lógica de `service.ts`.

## Checklist de pruebas

- [ ] Reserva adulto con franja disponible
- [ ] Reserva menor sin tutor → error validación
- [ ] Cupo agotado → mensaje 409
- [ ] Cancelar desde Mis reservas libera cupo
- [ ] Admin lista reservas del día
