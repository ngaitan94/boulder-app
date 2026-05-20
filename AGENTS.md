# AGENTS.md — Boulder App

Guía para agentes de IA y desarrolladores que trabajan en este repositorio. Incluye procesos de la aplicación, desarrollo local y despliegue.

**Aprendizaje / retrospectiva UI y CSS:** [docs/APRENDIZAJE.md](docs/APRENDIZAJE.md)

---

## Resumen del producto

Aplicación web para un **centro de escalada (boulder)** que permite:

- Reservar sesiones online (adultos o menores con tutor).
- Consultar y cancelar reservas con un **código de acceso** (token).
- Administrar reservas del día vía panel protegido.

**Stack:** [Astro 5](https://astro.build) (SSR), adaptador `@astrojs/node` (standalone), SQLite (`better-sqlite3`), validación [Zod](https://zod.dev), fuente Montserrat Variable.

---

## Requisitos

- **Node.js** 18+ (recomendado 20 LTS).
- **npm** 9+.
- macOS/Linux: compilador C++ para `better-sqlite3` (Xcode CLI Tools / `build-essential`).

---

## Desarrollo local

### 1. Instalación

```bash
cd boulder-app
npm install
cp .env.example .env
```

Edita `.env`:

```env
ADMIN_TOKEN=un-secreto-largo-minimo-32-chars
TZ=America/Santiago
```

En desarrollo, si no defines `ADMIN_TOKEN`, se usa `dev-admin-change-me` (ver `src/lib/security.ts`).

### 2. Base de datos

```bash
npm run db:seed
```

- Crea `data/boulder.db` (carpeta `data/` está en `.gitignore`).
- Inserta 3 actividades y franjas horarias para los próximos 14 días (lun–sáb, horas 10/12/16/18).
- Si ya hay actividades, el script termina sin duplicar.

El esquema también se aplica automáticamente en el primer `getDb()` al arrancar la app.

### 3. Servidor de desarrollo

```bash
npm run dev
```

Por defecto Astro escucha en `http://localhost:4321`.

### 4. Build y preview de producción

```bash
npm run build
npm run preview
```

Preview usa el build SSR; útil para validar antes de deploy.

### 5. Comandos npm

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Dev server con HMR |
| `npm run build` | Build SSR → `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run db:seed` | Poblar SQLite de desarrollo |
| `npm run astro` | CLI de Astro |

---

## Estructura del proyecto

```
boulder-app/
├── AGENTS.md                 # Esta guía
├── docs/APRENDIZAJE.md       # Lecciones aprendidas (CSS, flujos)
├── .env.example
├── astro.config.mjs          # output: server, adapter node standalone
├── data/boulder.db           # SQLite (generado, no commitear)
├── scripts/seed.mjs
├── public/                   # Assets estáticos (logo, favicon)
└── src/
    ├── config/site.ts        # Marca, nav, contacto
    ├── layouts/
    │   ├── Layout.astro      # Shell + imports CSS globales + :root
    │   └── BookingLayout.astro
    ├── components/           # Header, Footer, Button, BookingHero, …
    ├── styles/
    │   ├── reset.css
    │   ├── style.css         # Utilidades (.hide, .flex-row, …)
    │   ├── ui.css
    │   └── booking.css       # Flujo reserva (GLOBAL)
    ├── lib/
    │   ├── security.ts
    │   └── booking/
    │       ├── db.ts
    │       ├── service.ts
    │       ├── validators.ts
    │       └── types.ts
    ├── middleware.ts
    └── pages/
        ├── index.astro
        ├── reservar/index.astro
        ├── reservar/confirmacion.astro
        ├── mis-reservas.astro
        ├── admin/
        └── api/
```

**Alias TypeScript:** `@/*` → `src/*` (ver `tsconfig.json`).

---

## Procesos de la aplicación

### Flujo público: reservar

```mermaid
sequenceDiagram
  participant U as Usuario
  participant P as /reservar
  participant API as API
  participant DB as SQLite

  U->>P: Tipo + actividad + fecha
  P->>API: GET /api/slots
  API->>DB: Franjas con cupo
  DB-->>P: slots[]
  U->>P: Datos contacto + participantes
  P->>API: POST /api/bookings
  API->>DB: Transacción (cupo--)
  DB-->>P: access_token
  P->>U: Redirect /reservar/confirmacion?token=
```

**Pasos en UI** (`src/pages/reservar/index.astro`):

1. Tipo de reserva (`adult` | `minor`).
2. Selección de actividad (lista desde `listActivities()` en SSR).
3. Fecha + franjas (fetch cliente a `/api/slots`).
4. Formulario contacto, participantes, consentimiento → `POST /api/bookings`.

**Reglas de negocio** (`createBookingSchema` + `service.ts`):

- Menor: obligatorio tutor (`guardian_name`, `guardian_email`) y al menos un participante menor.
- Adulto: participantes no marcados como menor.
- Edad validada contra `min_age` / `max_age` de la actividad si hay `birth_date`.
- Cupo: update atómico; si no hay plaza → `409 NO_CAPACITY`.

### Flujo público: mis reservas

1. Usuario introduce **código de reserva** (48 hex).
2. `GET /api/bookings/:token` → detalle (actividad, fecha, estado, participantes).
3. Si estado `confirmed`, puede `DELETE /api/bookings/:token` (cancelación usuario; devuelve cupo).

URL con token: `/mis-reservas?token=...` (precarga el input).

### Flujo admin

1. `/admin/login` → `POST /api/admin/login` con body `{ "token": "<ADMIN_TOKEN>" }`.
2. Cookie `admin_session` (8 h, httpOnly, `secure` en producción).
3. `/admin` → enlace a `/admin/reservas`.
4. `/admin/reservas` → `GET /api/admin/bookings?date=YYYY-MM-DD`.

**Middleware** (`src/middleware.ts`): sin cookie válida, redirige páginas admin a login y APIs admin responden `401`.

---

## API HTTP

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| `GET` | `/api/slots?activity_id=&date=` | — | Franjas disponibles |
| `POST` | `/api/bookings` | — | Crear reserva |
| `GET` | `/api/bookings/:token` | Token en URL | Detalle reserva |
| `DELETE` | `/api/bookings/:token` | Token en URL | Cancelar (usuario) |
| `POST` | `/api/admin/login` | — | Login admin |
| `GET` | `/api/admin/bookings?date=` | Cookie admin | Listado del día |

**Errores habituales (JSON `{ error, code? }`):**

- `400` validación / parámetros inválidos
- `401` admin no autenticado
- `404` no encontrado
- `409` cupo agotado (`NO_CAPACITY`)
- `429` rate limit
- `503` `ADMIN_TOKEN` no configurado en producción

---

## Modelo de datos (SQLite)

| Tabla | Uso |
|-------|-----|
| `activities` | Tipos de sesión (duración, cupo, edades) |
| `time_slots` | Franjas con `capacity_remaining` |
| `bookings` | Reserva + `access_token` + estado |
| `participants` | Personas de la reserva |

Estados de reserva: `confirmed`, `cancelled_by_user`, `cancelled_by_admin`.

---

## CSS y UI (importante para agentes)

### Imports obligatorios

En `src/layouts/Layout.astro` deben importarse **siempre**:

```astro
import '@/styles/reset.css';
import '@/styles/style.css';
import '@/styles/ui.css';
import '@/styles/booking.css';
```

**No** quitar `booking.css` del layout. Las páginas de reserva no deben depender de un `<style>` local para `.booking-card` / `.btn-submit`.

### Dónde editar estilos

| Objetivo | Archivo |
|----------|---------|
| Tarjetas, formulario, wizard, botones reserva | `src/styles/booking.css` |
| Variables de color/espaciado | `Layout.astro` (`:root` en `is:global`) |
| Componente aislado (botón CTA, hero) | `<style>` del `.astro` del componente |
| Páginas del flujo reserva | Usar `BookingLayout.astro` |

### Contenido dinámico (JS)

`mis-reservas.astro` y partes de `reservar/index.astro` insertan HTML con `innerHTML`. Solo funcionan clases definidas en CSS **global** (`booking.css`), no estilos con scope de Astro.

### Utilidad `.hide`

Definida en `src/styles/style.css`. Usada para mostrar/ocultar pasos del wizard.

---

## Configuración del sitio

Editar `src/config/site.ts`: nombre, email, teléfono, WhatsApp, logo (`public/`), navegación y enlaces del footer.

---

## Despliegue

### Modo de salida

- `output: 'server'` + `@astrojs/node` en modo **`standalone`**.
- Tras `npm run build`:
  - Servidor Node: `dist/server/entry.mjs`
  - Assets estáticos: `dist/client/`

### Variables de entorno (producción)

| Variable | Obligatorio | Descripción |
|----------|-------------|-------------|
| `ADMIN_TOKEN` | **Sí** | Secreto largo (`openssl rand -hex 32`). En prod no se permite el valor por defecto. |
| `TZ` | Recomendado | Ej. `America/Santiago` |
| `HOST` | Opcional | Default `0.0.0.0` en standalone |
| `PORT` | Opcional | Default `8080` |

### Pasos típicos en servidor

```bash
# En el servidor (misma arquitectura que producción)
git clone <repo> && cd boulder-app
npm ci
cp .env.example .env
# Editar .env con ADMIN_TOKEN fuerte
npm run db:seed    # Primera vez o entorno nuevo
npm run build
```

**Arranque:**

```bash
HOST=0.0.0.0 PORT=8080 node dist/server/entry.mjs
```

Recomendaciones:

- **Persistir** `data/boulder.db` (volumen o backup); no está en git.
- Proceso manager: systemd, PM2 o Docker con reinicio automático.
- Proxy inverso (nginx/Caddy) con TLS delante del puerto Node.
- `better-sqlite3`: instalar dependencias de build en la imagen/host de producción.

### Docker (orientación)

No hay `Dockerfile` en el repo; un agente puede añadir uno basado en `node:20-bookworm`, copiar `dist/`, `package.json`, `node_modules` de producción, volumen para `/app/data`.

### Vercel / serverless

**No compatible** tal cual: SQLite local y `better-sqlite3` requieren disco persistente y proceso Node largo. Para serverless habría que migrar DB (Postgres/Supabase) y revisar el adaptador.

---

## Seguridad

- Headers en todas las respuestas (`SECURITY_HEADERS` en `middleware.ts`).
- CSP permite `'unsafe-inline'` en scripts (wizard con `<script is:inline>`); tenerlo en cuenta si se endurece CSP.
- Tokens de reserva: formato estricto 48 hex; no enumerables por diseño si el secreto es aleatorio.
- Admin: comparación timing-safe del token; cookie firmada con HMAC del secreto.
- Rate limiting en memoria (una instancia).

---

## Tareas habituales para agentes

### Añadir una actividad

1. Insertar en DB (seed o script SQL) o extender `scripts/seed.mjs`.
2. La UI en `/reservar` lista actividades vía `listActivities()` automáticamente.

### Cambiar estilos del formulario de reserva

1. Editar `src/styles/booking.css`.
2. Verificar que `Layout.astro` sigue importando ese archivo.
3. Probar `/reservar` y `/mis-reservas` (incl. estado tras `innerHTML`).

### Nueva página pública de reserva

```astro
---
import BookingLayout from '@/layouts/BookingLayout.astro';
---
<BookingLayout title="..." description="...">
  <!-- contenido -->
</BookingLayout>
```

### Nueva ruta API

- Crear `src/pages/api/...ts` exportando `GET` / `POST` / etc. (`APIRoute`).
- Reutilizar `src/lib/booking/service.ts` y validadores Zod.
- Si es admin: ruta bajo `/api/admin/` (middleware aplica auth).

---

## Checklist antes de PR / deploy

- [ ] `npm run build` sin errores
- [ ] `ADMIN_TOKEN` definido en producción
- [ ] `data/` existe y es escribible en el servidor
- [ ] Seed ejecutado en entorno nuevo
- [ ] Flujo manual: reservar → confirmación → mis reservas → cancelar
- [ ] Login admin → listado reservas del día

---

## No hacer (anti-patrones)

- Quitar `booking.css` del `Layout.astro` y esperar estilos en páginas sueltas.
- Poner estilos de `.booking-form` solo en `<style>` scoped de una página (no aplican a HTML generado por JS).
- Commitear `.env` o `data/boulder.db`.
- Desplegar en producción sin `ADMIN_TOKEN` personalizado.
- Asumir que `npm run dev` valida el mismo bundle CSS que `npm run build` sin recargar tras cambios en imports del layout.

---

## Enlaces útiles

- [Astro server endpoints](https://docs.astro.build/en/guides/endpoints/)
- [Astro middleware](https://docs.astro.build/en/guides/middleware/)
- [@astrojs/node adapter](https://docs.astro.build/en/guides/integrations-guide/node/)
