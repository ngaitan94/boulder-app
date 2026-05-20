import { a3 as createComponent, am as renderTemplate, ae as renderComponent, ab as maybeRenderHead, $ as addAttribute } from '../../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_BwlCaXxg.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Reservas = createComponent(async ($$result, $$props, $$slots) => {
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return renderTemplate(_a || (_a = __template(["", ` <script>
  async function load() {
    const date = document.getElementById('admin-date').value;
    const tbody = document.querySelector('#bookings-table tbody');
    tbody.innerHTML = '<tr><td colspan="5">Cargando\u2026</td></tr>';
    const res = await fetch('/api/admin/bookings?date=' + date);
    const { bookings } = await res.json();
    tbody.innerHTML = bookings.map(b => {
      const st = b.status === 'confirmed' ? 'confirmed' : 'cancelled';
      return '<tr><td>' + new Date(b.starts_at).toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'}) +
        '</td><td>' + b.activity_name + '</td><td>' + b.contact_name + '<br><small>' + b.contact_email + '</small></td><td>' +
        b.booking_type + '</td><td><span class="status-badge ' + st + '">' + b.status + '</span></td></tr>';
    }).join('') || '<tr><td colspan="5">Sin reservas este d\xEDa</td></tr>';
  }
  document.getElementById('load-bookings').addEventListener('click', load);
  load();
<\/script>`])), renderComponent($$result, "Layout", $$Layout, { "title": "Admin \u2014 Reservas" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="main-wrapper booking-section"> <h1>Reservas del día</h1> <div class="booking-toolbar"> <div> <label for="admin-date">Fecha</label> <input type="date" id="admin-date"${addAttribute(today, "value")}> </div> <button type="button" class="btn-submit" id="load-bookings">Cargar</button> </div> <div class="booking-card admin-table-wrap"> <table class="admin-table" id="bookings-table"> <thead> <tr><th>Hora</th><th>Actividad</th><th>Contacto</th><th>Tipo</th><th>Estado</th></tr> </thead> <tbody></tbody> </table> </div> </section> ` }));
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/admin/reservas.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/admin/reservas.astro";
const $$url = "/admin/reservas";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Reservas,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
