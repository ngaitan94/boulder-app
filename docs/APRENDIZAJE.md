# Aprendizaje del proyecto — Boulder App

Notas de lo aprendido al construir y pulir la app de reservas (Astro 5 + SQLite). Sirve como retrospectiva para el equipo y contexto histórico; la guía operativa para agentes está en [AGENTS.md](../AGENTS.md).

---

## 1. Astro y CSS: por qué “no había estilos”

### Síntoma

Las páginas `/reservar` y `/mis-reservas` mostraban HTML con clases (`booking-card`, `btn-submit`, etc.) pero **aspecto casi sin diseño**.

### Causa raíz

Los estilos vivían en `src/styles/booking.css`, pero **`Layout.astro` no los importaba**. Solo cargaba `reset.css` y `style.css`. En Astro, un `.css` importado en el frontmatter de un layout es **global**; si no está en la cadena de imports, **no entra al bundle**.

No era un bug de “scope” de las páginas `.astro`, sino de **CSS ausente en el build**.

### Regla práctica

| Dónde pones el CSS | ¿Alcance? | Uso recomendado |
|--------------------|-----------|-----------------|
| `import '@/styles/foo.css'` en `Layout.astro` | Global en toda la app | Tokens, booking, utilidades |
| `<style>` en un `.astro` | Solo nodos de ese componente | Header, Button, Hero |
| `<style is:global>` en layout | Global explícito | `:root`, `body` |
| HTML vía `innerHTML` en `<script>` | Necesita clases **globales** | Detalle de reserva, filas dinámicas |

### Conflicto con `reset.css`

El reset usa `all: unset` y deja `input` sin borde. Los estilos de booking deben **reaplicar** `display`, `border`, `background` bajo un contenedor amplio (`.booking-section input:not([type=radio])...`), no solo `.booking-form input`, porque el campo de **fecha** y el **código de búsqueda** están fuera del `<form>`.

---

## 2. Patrón de layouts

- **`Layout.astro`**: shell del sitio (header, footer, imports globales de CSS, variables `:root`).
- **`BookingLayout.astro`**: envoltorio del flujo de reserva (`booking-page`, ancho máximo, `booking-section--narrow`).

Toda página de reserva debería usar `BookingLayout`, no repetir `main-wrapper booking-section` a mano.

---

## 3. Flujo de reserva (cliente)

1. El usuario elige tipo (adulto / menor con tutor).
2. Elige actividad → se muestra paso 3.
3. Elige fecha → `GET /api/slots?activity_id=&date=` → botones de franja.
4. Al elegir franja → paso 4 (formulario).
5. `POST /api/bookings` → redirección a `/reservar/confirmacion?token=...`.

El progreso visual (`booking-progress`) se actualiza con JS en la misma página (`setProgress`). No hay router SPA: es multi-paso en un solo documento con tarjetas `.hide`.

---

## 4. Token de acceso

- Al crear reserva se genera `access_token` (48 caracteres hex).
- El usuario lo usa en **Mis reservas** o en el enlace de confirmación.
- No es autenticación de usuario: es **capability URL** (quien tiene el código ve/cancela esa reserva).

Validación en API: `isValidAccessToken()` en `src/lib/security.ts`.

---

## 5. Admin y seguridad

- Login: `POST /api/admin/login` con `ADMIN_TOKEN` → cookie `admin_session` (HMAC, httpOnly).
- Middleware protege `/admin/*` (excepto login) y `/api/admin/*` (excepto login).
- En producción, si `ADMIN_TOKEN` falta o es el valor por defecto, `getAdminSecret()` lanza error → 503.

Rate limits en memoria (por IP): login admin (5 / 15 min), crear reserva (20 / h). En despliegue con varias instancias habría que externalizar (Redis, etc.).

---

## 6. Base de datos

- SQLite en `data/boulder.db` (gitignored).
- `getDb()` crea esquema en primer arranque; `npm run db:seed` rellena actividades y franjas 14 días.
- Reserva en **transacción**: decrementa `capacity_remaining` o falla con `NO_CAPACITY`.
- Cancelación devuelve plaza al slot.

`better-sqlite3` es módulo nativo: en deploy hay que `npm ci` **en el mismo OS/arquitectura** que ejecuta el servidor.

---

## 7. Qué haríamos distinto la próxima vez

1. Importar `booking.css` en `Layout.astro` desde el primer commit del flujo de reserva.
2. Un solo archivo `tokens.css` con todas las variables `:root` (evitar duplicar en layout).
3. Tests smoke de “la página reservar incluye reglas `.booking-card` en el CSS emitido”.
4. Para pasos del wizard, valorar **islands** o **view transitions** solo si hace falta; el wizard actual es suficiente con CSS global + JS mínimo.

---

## 8. Referencias en el repo

| Tema | Archivos |
|------|----------|
| Estilos reserva | `src/styles/booking.css`, `src/layouts/Layout.astro` |
| Layout reserva | `src/layouts/BookingLayout.astro` |
| Lógica negocio | `src/lib/booking/service.ts` |
| API | `src/pages/api/**` |
| Protección | `src/middleware.ts`, `src/lib/security.ts` |
