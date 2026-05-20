import { a3 as createComponent, am as renderTemplate, ae as renderComponent, ab as maybeRenderHead, $ as addAttribute } from '../chunks/astro/server_B6tyLVbl.mjs';
import 'piccolore';
import { $ as $$BookingLayout } from '../chunks/BookingLayout_jYNctaEi.mjs';
import { l as listActivities } from '../chunks/service_CaaFITO5.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const activities = await listActivities();
  return renderTemplate(_a || (_a = __template(["", ` <script>
  let selectedActivityId = null;
  let selectedSlotId = null;

  const progressEl = document.getElementById('booking-progress');
  const setProgress = (step) => {
    progressEl.querySelectorAll('li').forEach((li) => {
      const n = Number(li.dataset.step);
      li.classList.toggle('active', n === step);
      li.classList.toggle('done', n < step);
    });
  };

  const errEl = document.getElementById('booking-error');
  const showErr = (msg) => { errEl.textContent = msg; errEl.classList.remove('hide'); };
  const hideErr = () => errEl.classList.add('hide');

  document.querySelectorAll('input[name="booking_type"]').forEach((r) => {
    r.addEventListener('change', () => {
      document.getElementById('guardian-fields').classList.toggle('hide', r.value !== 'minor');
      setProgress(2);
      renderParticipants();
    });
  });

  const selectActivity = (el) => {
    document.querySelectorAll('.activity-item').forEach((x) => x.classList.remove('selected'));
    el.classList.add('selected');
    selectedActivityId = el.dataset.id;
    document.getElementById('step-3').classList.remove('hide');
    setProgress(3);
    loadSlots();
  };

  document.querySelectorAll('.activity-item').forEach((el) => {
    el.addEventListener('click', () => selectActivity(el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectActivity(el); }
    });
  });

  const dateInput = document.getElementById('slot-date');
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  dateInput.min = minDate.toISOString().slice(0, 10);
  dateInput.value = minDate.toISOString().slice(0, 10);
  dateInput.addEventListener('change', loadSlots);

  async function loadSlots() {
    if (!selectedActivityId) return;
    const grid = document.getElementById('slot-grid');
    grid.innerHTML = '<p class="slot-loading">Cargando horarios\u2026</p>';
    const res = await fetch(\`/api/slots?activity_id=\${selectedActivityId}&date=\${dateInput.value}\`);
    const { slots } = await res.json();
    grid.innerHTML = '';
    if (!slots.length) {
      grid.innerHTML = '<p class="slot-empty">No hay franjas disponibles este d\xEDa. Prueba otra fecha.</p>';
      return;
    }
    slots.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn';
      const d = new Date(s.starts_at);
      btn.textContent = d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }) + \` \xB7 \${s.capacity_remaining} plazas\`;
      btn.dataset.id = s.id;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSlotId = s.id;
        document.getElementById('time_slot_id').value = s.id;
        document.getElementById('step-4').classList.remove('hide');
        setProgress(4);
        renderParticipants();
        document.getElementById('step-4').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      grid.appendChild(btn);
    });
  }

  function renderParticipants() {
    const isMinor = document.querySelector('input[name="booking_type"]:checked').value === 'minor';
    const list = document.getElementById('participants-list');
    if (!list.children.length) addParticipantRow(isMinor);
  }

  function addParticipantRow(isMinor) {
    const list = document.getElementById('participants-list');
    const div = document.createElement('div');
    div.className = 'participant-row';
    div.innerHTML = \`
      <label>Nombre *</label><input type="text" class="p-name" required />
      <label>Fecha nacimiento</label><input type="date" class="p-birth" />
      <label class="consent-label"><input type="checkbox" class="p-minor" \${isMinor ? 'checked' : ''} /> Es menor</label>
    \`;
    list.appendChild(div);
  }

  document.getElementById('add-participant').addEventListener('click', () => {
    const isMinor = document.querySelector('input[name="booking_type"]:checked').value === 'minor';
    addParticipantRow(isMinor);
  });

  document.getElementById('booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    hideErr();
    if (!selectedSlotId) { showErr('Selecciona una franja horaria'); return; }
    const booking_type = document.querySelector('input[name="booking_type"]:checked').value;
    const participants = [...document.querySelectorAll('.participant-row')].map((row) => ({
      full_name: row.querySelector('.p-name').value,
      birth_date: row.querySelector('.p-birth').value || undefined,
      is_minor: row.querySelector('.p-minor').checked,
    }));
    const body = {
      time_slot_id: selectedSlotId,
      booking_type,
      contact_name: document.getElementById('contact_name').value,
      contact_email: document.getElementById('contact_email').value,
      contact_phone: document.getElementById('contact_phone').value || undefined,
      guardian_name: document.getElementById('guardian_name').value || undefined,
      guardian_email: document.getElementById('guardian_email').value || undefined,
      consent_accepted: document.getElementById('consent').checked,
      participants,
    };
    const btn = document.getElementById('submit-booking');
    btn.disabled = true;
    btn.textContent = 'Procesando\u2026';
    const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    btn.disabled = false;
    btn.textContent = 'Confirmar reserva';
    if (!res.ok) { showErr(data.error || 'Error al reservar'); return; }
    window.location.href = \`/reservar/confirmacion?token=\${encodeURIComponent(data.access_token)}\`;
  });
<\/script>`], ["", ` <script>
  let selectedActivityId = null;
  let selectedSlotId = null;

  const progressEl = document.getElementById('booking-progress');
  const setProgress = (step) => {
    progressEl.querySelectorAll('li').forEach((li) => {
      const n = Number(li.dataset.step);
      li.classList.toggle('active', n === step);
      li.classList.toggle('done', n < step);
    });
  };

  const errEl = document.getElementById('booking-error');
  const showErr = (msg) => { errEl.textContent = msg; errEl.classList.remove('hide'); };
  const hideErr = () => errEl.classList.add('hide');

  document.querySelectorAll('input[name="booking_type"]').forEach((r) => {
    r.addEventListener('change', () => {
      document.getElementById('guardian-fields').classList.toggle('hide', r.value !== 'minor');
      setProgress(2);
      renderParticipants();
    });
  });

  const selectActivity = (el) => {
    document.querySelectorAll('.activity-item').forEach((x) => x.classList.remove('selected'));
    el.classList.add('selected');
    selectedActivityId = el.dataset.id;
    document.getElementById('step-3').classList.remove('hide');
    setProgress(3);
    loadSlots();
  };

  document.querySelectorAll('.activity-item').forEach((el) => {
    el.addEventListener('click', () => selectActivity(el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectActivity(el); }
    });
  });

  const dateInput = document.getElementById('slot-date');
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  dateInput.min = minDate.toISOString().slice(0, 10);
  dateInput.value = minDate.toISOString().slice(0, 10);
  dateInput.addEventListener('change', loadSlots);

  async function loadSlots() {
    if (!selectedActivityId) return;
    const grid = document.getElementById('slot-grid');
    grid.innerHTML = '<p class="slot-loading">Cargando horarios\u2026</p>';
    const res = await fetch(\\\`/api/slots?activity_id=\\\${selectedActivityId}&date=\\\${dateInput.value}\\\`);
    const { slots } = await res.json();
    grid.innerHTML = '';
    if (!slots.length) {
      grid.innerHTML = '<p class="slot-empty">No hay franjas disponibles este d\xEDa. Prueba otra fecha.</p>';
      return;
    }
    slots.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn';
      const d = new Date(s.starts_at);
      btn.textContent = d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }) + \\\` \xB7 \\\${s.capacity_remaining} plazas\\\`;
      btn.dataset.id = s.id;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSlotId = s.id;
        document.getElementById('time_slot_id').value = s.id;
        document.getElementById('step-4').classList.remove('hide');
        setProgress(4);
        renderParticipants();
        document.getElementById('step-4').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      grid.appendChild(btn);
    });
  }

  function renderParticipants() {
    const isMinor = document.querySelector('input[name="booking_type"]:checked').value === 'minor';
    const list = document.getElementById('participants-list');
    if (!list.children.length) addParticipantRow(isMinor);
  }

  function addParticipantRow(isMinor) {
    const list = document.getElementById('participants-list');
    const div = document.createElement('div');
    div.className = 'participant-row';
    div.innerHTML = \\\`
      <label>Nombre *</label><input type="text" class="p-name" required />
      <label>Fecha nacimiento</label><input type="date" class="p-birth" />
      <label class="consent-label"><input type="checkbox" class="p-minor" \\\${isMinor ? 'checked' : ''} /> Es menor</label>
    \\\`;
    list.appendChild(div);
  }

  document.getElementById('add-participant').addEventListener('click', () => {
    const isMinor = document.querySelector('input[name="booking_type"]:checked').value === 'minor';
    addParticipantRow(isMinor);
  });

  document.getElementById('booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    hideErr();
    if (!selectedSlotId) { showErr('Selecciona una franja horaria'); return; }
    const booking_type = document.querySelector('input[name="booking_type"]:checked').value;
    const participants = [...document.querySelectorAll('.participant-row')].map((row) => ({
      full_name: row.querySelector('.p-name').value,
      birth_date: row.querySelector('.p-birth').value || undefined,
      is_minor: row.querySelector('.p-minor').checked,
    }));
    const body = {
      time_slot_id: selectedSlotId,
      booking_type,
      contact_name: document.getElementById('contact_name').value,
      contact_email: document.getElementById('contact_email').value,
      contact_phone: document.getElementById('contact_phone').value || undefined,
      guardian_name: document.getElementById('guardian_name').value || undefined,
      guardian_email: document.getElementById('guardian_email').value || undefined,
      consent_accepted: document.getElementById('consent').checked,
      participants,
    };
    const btn = document.getElementById('submit-booking');
    btn.disabled = true;
    btn.textContent = 'Procesando\u2026';
    const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json();
    btn.disabled = false;
    btn.textContent = 'Confirmar reserva';
    if (!res.ok) { showErr(data.error || 'Error al reservar'); return; }
    window.location.href = \\\`/reservar/confirmacion?token=\\\${encodeURIComponent(data.access_token)}\\\`;
  });
<\/script>`])), renderComponent($$result, "BookingLayout", $$BookingLayout, { "title": "Reservar sesi\xF3n", "description": "Reserva tu hora en el centro de escalada" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<header class="booking-page-header"> <h1>Reservar sesión</h1> <p class="page-intro">Completa los pasos para confirmar tu plaza. Recibirás un código para consultar o cancelar la reserva.</p> </header> <ol class="booking-progress" id="booking-progress" aria-label="Progreso de reserva"> <li class="active" data-step="1">Tipo</li> <li data-step="2">Actividad</li> <li data-step="3">Horario</li> <li data-step="4">Datos</li> </ol> <div id="booking-error" class="booking-msg error hide" role="alert"></div> <div class="booking-card" id="step-1"> <h2>1. Tipo de reserva</h2> <div class="choice-group"> <label class="choice-chip"> <input type="radio" name="booking_type" value="adult" checked>
Adulto
</label> <label class="choice-chip"> <input type="radio" name="booking_type" value="minor">
Menor (con tutor)
</label> </div> </div> <div class="booking-card" id="step-2"> <h2>2. Actividad</h2> <div class="activity-list" id="activity-list"> ${activities.map((a) => renderTemplate`<div class="activity-item" tabindex="0" role="button"${addAttribute(a.id, "data-id")}> <h3>${a.name}</h3> <p>${a.description}</p> <small>${a.duration_minutes} min · cupo máx. ${a.max_participants}</small> </div>`)} </div> </div> <div class="booking-card hide" id="step-3"> <h2>3. Fecha y hora</h2> <label for="slot-date">Fecha</label> <input type="date" id="slot-date" name="slot_date"> <div class="slot-grid" id="slot-grid"></div> </div> <div class="booking-card hide" id="step-4"> <h2>4. Datos de contacto</h2> <form class="booking-form" id="booking-form"> <input type="hidden" id="time_slot_id" name="time_slot_id"> <div class="form-grid form-grid--2"> <div> <label for="contact_name">Nombre contacto *</label> <input type="text" id="contact_name" required autocomplete="name"> </div> <div> <label for="contact_email">Email *</label> <input type="email" id="contact_email" required autocomplete="email"> </div> <div class="field-full"> <label for="contact_phone">Teléfono</label> <input type="tel" id="contact_phone" autocomplete="tel"> </div> </div> <div id="guardian-fields" class="hide"> <h3>Datos del tutor / responsable</h3> <div class="form-grid form-grid--2"> <div> <label for="guardian_name">Nombre tutor *</label> <input type="text" id="guardian_name"> </div> <div> <label for="guardian_email">Email tutor *</label> <input type="email" id="guardian_email"> </div> </div> </div> <h3>Participantes</h3> <div id="participants-list"></div> <button type="button" class="btn-submit secondary" id="add-participant">+ Añadir participante</button> <label class="consent-label"> <input type="checkbox" id="consent" required>
Acepto las condiciones y responsabilidad del centro (tutor legal si aplica).
</label> <button type="submit" class="btn-submit" id="submit-booking">Confirmar reserva</button> </form> </div> ` }));
}, "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/reservar/index.astro", void 0);

const $$file = "/Users/test/Desktop/AGENCIA INADAPTADO/lab/boulder-app/src/pages/reservar/index.astro";
const $$url = "/reservar";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
