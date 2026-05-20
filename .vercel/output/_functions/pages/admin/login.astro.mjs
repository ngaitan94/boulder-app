import { a3 as createComponent, am as renderTemplate, ae as renderComponent, ab as maybeRenderHead } from '../../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_BwlCaXxg.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Login = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(["", " <script>\n  document.getElementById('login-btn').addEventListener('click', async () => {\n    const token = document.getElementById('admin-token').value;\n    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token }) });\n    const err = document.getElementById('login-err');\n    if (!res.ok) { err.textContent = 'Token inv\xE1lido'; err.classList.remove('hide'); return; }\n    window.location.href = '/admin';\n  });\n<\/script>"])), renderComponent($$result, "Layout", $$Layout, { "title": "Admin \u2014 Acceso" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="main-wrapper booking-section"> <h1>Panel de administración</h1> <p class="page-intro">Acceso restringido al personal del centro.</p> <div class="booking-card booking-form"> <label for="admin-token">Token de acceso</label> <input type="password" id="admin-token" autocomplete="current-password"> <button type="button" class="btn-submit" id="login-btn">Entrar</button> <p id="login-err" class="booking-msg error hide" role="alert"></p> </div> </section> ` }));
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/admin/login.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/admin/login.astro";
const $$url = "/admin/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
