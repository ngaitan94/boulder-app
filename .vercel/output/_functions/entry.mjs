import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_CXu--iIQ.mjs';
import { manifest } from './manifest_BgjjG6Gn.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/admin/login.astro.mjs');
const _page3 = () => import('./pages/admin/reservas.astro.mjs');
const _page4 = () => import('./pages/admin.astro.mjs');
const _page5 = () => import('./pages/api/admin/bookings.astro.mjs');
const _page6 = () => import('./pages/api/admin/login.astro.mjs');
const _page7 = () => import('./pages/api/bookings/_token_.astro.mjs');
const _page8 = () => import('./pages/api/bookings.astro.mjs');
const _page9 = () => import('./pages/api/slots.astro.mjs');
const _page10 = () => import('./pages/mis-reservas.astro.mjs');
const _page11 = () => import('./pages/reservar/confirmacion.astro.mjs');
const _page12 = () => import('./pages/reservar.astro.mjs');
const _page13 = () => import('./pages/terminos-y-condiciones.astro.mjs');
const _page14 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/admin/login.astro", _page2],
    ["src/pages/admin/reservas.astro", _page3],
    ["src/pages/admin/index.astro", _page4],
    ["src/pages/api/admin/bookings.ts", _page5],
    ["src/pages/api/admin/login.ts", _page6],
    ["src/pages/api/bookings/[token].ts", _page7],
    ["src/pages/api/bookings.ts", _page8],
    ["src/pages/api/slots.ts", _page9],
    ["src/pages/mis-reservas.astro", _page10],
    ["src/pages/reservar/confirmacion.astro", _page11],
    ["src/pages/reservar/index.astro", _page12],
    ["src/pages/terminos-y-condiciones.astro", _page13],
    ["src/pages/index.astro", _page14]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "middlewareSecret": "3840df8e-53a5-43b9-947d-8fdcd339b805",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
