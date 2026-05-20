# Boulder App — Reservas centro de escalada

Aplicación de agendamiento con Astro 5, **Supabase (Postgres)** y despliegue en **Vercel**.

## Enlaces desplegados

| Servicio | URL |
|----------|-----|
| **Web (Vercel)** | https://boulder-app-lake.vercel.app |
| **Repositorio** | https://github.com/ngaitan94/boulder-app |
| **Supabase** | https://supabase.com/dashboard/project/xlvaszfuwjlmbtmwipia |

## Requisitos

- Node.js 20+

## Instalación local

```bash
npm install
cp .env.example .env
# Edita .env: DATABASE_URL (Supabase → Settings → Database → URI pooler) y ADMIN_TOKEN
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

| Variable | Descripción |
|----------|-------------|
| `DATABASE_URL` | Cadena Postgres de Supabase (Transaction pooler, puerto 6543) |
| `ADMIN_TOKEN` | Token largo para el panel (`openssl rand -hex 32`) |
| `TZ` | Zona horaria, ej. `America/Santiago` |

En Vercel: **Project → Settings → Environment Variables**. `ADMIN_TOKEN` y `TZ` ya están en producción; falta **`DATABASE_URL`** para que `/reservar` y las APIs funcionen.

Cadena de ejemplo (sustituye `[PASSWORD]` por la contraseña de la base en Supabase):

```
postgresql://postgres.xlvaszfuwjlmbtmwipia:[PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
```

Tras añadirla, redeploy: `vercel deploy --prod` o push a `main`.

## API

- `GET /api/slots?activity_id=&date=`
- `POST /api/bookings`
- `GET /api/bookings/:token`
- `DELETE /api/bookings/:token` — cancelación usuario

## Base de datos (Supabase)

- Proyecto: **boulder-app** (`xlvaszfuwjlmbtmwipia`, región `sa-east-1`)
- Migración: `supabase/migrations/20260520_initial_schema.sql`
- Datos de prueba: 3 actividades y 144 franjas (ya cargados en el proyecto remoto)

## Producción

```bash
npm run build
vercel deploy --prod
```

Guía detallada para agentes y despliegue: [AGENTS.md](./AGENTS.md)

## Checklist de pruebas

- [ ] Reserva adulto con franja disponible
- [ ] Reserva menor sin tutor → error validación
- [ ] Cupo agotado → mensaje 409
- [ ] Cancelar desde Mis reservas libera cupo
- [ ] Admin lista reservas del día
