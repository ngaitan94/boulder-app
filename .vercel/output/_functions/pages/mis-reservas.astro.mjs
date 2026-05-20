import { a3 as createComponent, am as renderTemplate, ae as renderComponent, a2 as createAstro, ab as maybeRenderHead, $ as addAttribute } from '../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$BookingLayout } from '../chunks/BookingLayout_jYNctaEi.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$MisReservas = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MisReservas;
  const token = Astro2.url.searchParams.get("token") ?? "";
  return renderTemplate(_a || (_a = __template(["", ` <script>
  const tokenInput = document.getElementById('lookup-token');
  const detail = document.getElementById('booking-detail');
  const cancelBtn = document.getElementById('cancel-btn');

  async function load() {
    const t = tokenInput.value.trim();
    if (!t) {
      detail.classList.add('hide');
      cancelBtn.classList.add('hide');
      return;
    }
    detail.classList.remove('hide');
    detail.innerHTML = '<p class="slot-loading">Buscando reserva\u2026</p>';
    const res = await fetch('/api/bookings/' + encodeURIComponent(t));
    const data = await res.json();
    if (!res.ok) {
      detail.innerHTML = '<div class="booking-msg error"><p>' + (data.error || 'Reserva no encontrada. Comprueba el c\xF3digo.') + '</p></div>';
      cancelBtn.classList.add('hide');
      return;
    }
    const { booking, slot, participants } = data;
    const statusClass = booking.status === 'confirmed' ? 'confirmed' : 'cancelled';
    const statusLabel = booking.status === 'confirmed' ? 'Confirmada' : 'Cancelada';
    detail.innerHTML =
      '<h2>' + slot.activity_name + '</h2>' +
      '<p><strong>Fecha y hora:</strong> ' + new Date(slot.starts_at).toLocaleString('es-CL', { dateStyle: 'full', timeStyle: 'short' }) + '</p>' +
      '<p><strong>Estado:</strong> <span class="status-badge ' + statusClass + '">' + statusLabel + '</span></p>' +
      '<h3>Participantes</h3>' +
      '<ul>' + participants.map((p) => '<li>' + p.full_name + '</li>').join('') + '</ul>';
    cancelBtn.classList.toggle('hide', booking.status !== 'confirmed');
    cancelBtn.dataset.token = t;
  }

  document.getElementById('lookup-btn').addEventListener('click', load);
  tokenInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') load(); });
  if (tokenInput.value) load();

  cancelBtn.addEventListener('click', async () => {
    if (!confirm('\xBFCancelar esta reserva? Esta acci\xF3n no se puede deshacer.')) return;
    cancelBtn.disabled = true;
    const res = await fetch('/api/bookings/' + encodeURIComponent(cancelBtn.dataset.token), { method: 'DELETE' });
    cancelBtn.disabled = false;
    if (res.ok) load();
    else alert('No se pudo cancelar la reserva');
  });
<\/script>`])), renderComponent($$result, "BookingLayout", $$BookingLayout, { "title": "Mis reservas", "description": "Consulta tu reserva" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<header class="booking-page-header"> <h1>Mis reservas</h1> <p class="page-intro">Introduce el código que recibiste al confirmar tu reserva para ver el detalle o cancelarla.</p> </header> <div class="booking-card lookup-card"> <h2>Buscar reserva</h2> <div class="booking-toolbar"> <div class="lookup-field"> <label for="lookup-token">Código de reserva</label> <input type="text" id="lookup-token"${addAttribute(token, "value")} placeholder="Pega tu código aquí" autocomplete="off"> </div> <button type="button" class="btn-submit" id="lookup-btn">Buscar</button> </div> </div> <div id="booking-detail" class="booking-card hide" aria-live="polite"></div> <div class="lookup-actions"> <button type="button" class="btn-submit danger hide" id="cancel-btn">Cancelar reserva</button> <a href="/reservar" class="btn-submit secondary" style="text-decoration:none;">Nueva reserva</a> </div> ` }));
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/mis-reservas.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/mis-reservas.astro";
const $$url = "/mis-reservas";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$MisReservas,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
