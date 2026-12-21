'use strict';

const STORE_KEY = 'programaCongregacion_v1';
const SECTIONS = ['Apertura', 'Tesoros de la Biblia', 'Seamos mejores maestros', 'Nuestra vida cristiana', 'Discurso público', 'Estudio de La Atalaya', 'Tareas técnicas', 'Cierre'];
const TEMPLATES = { vida: 'Vida y Ministerio', finde: 'Fin de semana', tecnicas: 'Tareas técnicas' };
const DEFAULT_CATEGORIES = ['Ancianos', 'Siervos ministeriales', 'Publicadores', 'Hermanas', 'Jóvenes'];


/* Miembros precargados: Grupos de Predicación de la Congregación Pueblo Nuevo (grupos 1 a 7).
   El tercer valor conserva, sin interpretarla, la marca en rojo/rosado de la lista original. */
const SEED_MEMBERS = [
  ['Mario Alarcón', 1, true],
  ['José Ramirez', 1, true],
  ['Kevin Castillo', 1, false],
  ['Vanesa Castillo', 1, true],
  ['Maribel Castillo', 1, true],
  ['Carla Roman', 1, false],
  ['Carlos Roman', 1, false],
  ['Rocío Mena', 1, false],
  ['Fernando Martinez', 1, false],
  ['Debora Hdz', 1, false],
  ['Felix Mtz', 1, false],
  ['Gabriela de Alarcón', 1, true],
  ['Teresa Arellano', 1, false],
  ['Alejandra Zavala', 1, false],
  ['Mariana Zavala', 1, false],
  ['Cristian Zavala', 1, false],
  ['Araceli Romero', 1, false],
  ['David Zárate', 2, true],
  ['Raúl Morales', 2, true],
  ['Silvia de Morales', 2, true],
  ['Andrea Cuatzin', 2, false],
  ['Gloria Roman', 2, false],
  ['Jockebed de Atilano', 2, false],
  ['Raúl Morales Castillo', 2, false],
  ['Noemi de Morales', 2, false],
  ['Noemi Morales', 2, false],
  ['Sara Hernandez', 2, true],
  ['Mireya de Zarate', 2, false],
  ['Clementina Monroy', 2, true],
  ['Hortencia Ramirez', 2, true],
  ['Vanesa Ramírez', 2, true],
  ['Miguel Morales', 2, false],
  ['Ricardo Martínez', 3, true],
  ['Salvador Morales', 3, true],
  ['Miriam de Morales', 3, true],
  ['Maritza de Martínez', 3, true],
  ['Arleth Martínez', 3, false],
  ['Vanesa Hernández', 3, true],
  ['Aurora Hernández', 3, false],
  ['Silvina Martinez', 3, false],
  ['Julio López', 3, false],
  ['Marta de López', 3, false],
  ['Edith López', 3, false],
  ['Diana López', 3, false],
  ['Diana Elizabeth L', 3, false],
  ['Oliver Mateo L', 3, false],
  ['Veronica Villa', 3, false],
  ['Diego García', 3, false],
  ['Elizabeth García', 3, false],
  ['Leví González', 4, true],
  ['Josué López', 4, true],
  ['Fabiola Yaxi de Salgado', 4, false],
  ['Omar Munguía', 4, false],
  ['Michel de Munguía', 4, false],
  ['Hilario Miranda', 4, false],
  ['Roxana de Miranda', 4, false],
  ['David González', 4, false],
  ['Froilán González', 4, false],
  ['Luciana González', 4, true],
  ['Ofelia de González', 4, false],
  ['Juan González', 4, false],
  ['Josafat González', 4, false],
  ['Jessica González', 4, true],
  ['Haydee de González', 4, true],
  ['Jared Viveros', 4, false],
  ['Perla de Viveros', 4, false],
  ['Meltem Viveros', 4, false],
  ['Amayrani de Gómez', 4, false],
  ['Hugo Gómez', 4, false],
  ['Rubi Garduño', 4, false],
  ['José Domínguez', 4, false],
  ['Isaías Vázquez', 5, true],
  ['Rodolfo Rosales', 5, true],
  ['Edwin Hernández', 5, false],
  ['Saúl Hernández', 5, false],
  ['Ernesto Hernández', 5, false],
  ['Hugo Hernández', 5, false],
  ['Olivia de Hernández', 5, false],
  ['Luis Carbajal', 5, false],
  ['Mayte de Carbajal', 5, false],
  ['Juan Rojas', 5, false],
  ['Magaly de Rojas', 5, false],
  ['Elias Rojas', 5, false],
  ['Eliseo Casarín', 5, false],
  ['Julia de Vázquez', 5, true],
  ['Elvia Flores', 5, true],
  ['Ana Maria García', 5, false],
  ['Carlota García', 5, false],
  ['Anatolia Vazquez', 5, false],
  ['Mainor Calero', 6, true],
  ['Hipolito Rosales', 6, true],
  ['Josué Rodríguez', 6, false],
  ['Ana Domínguez', 6, false],
  ['Samuel Vega', 6, false],
  ['Veronica de Vega', 6, false],
  ['Ursula de Calero', 6, true],
  ['Roberto Fuentes', 6, false],
  ['Fabiola de Fuentes', 6, false],
  ['Roberto Carlos F', 6, false],
  ['Estela González', 6, false],
  ['Tomasa de Jesús', 6, false],
  ['Herminia Ortega', 6, false],
  ['Mayra Mercado', 6, false],
  ['Veronica Martínez', 6, false],
  ['Octavio Dominguez', 6, false],
  ['Israel López', 7, true],
  ['Jadiel López', 7, true],
  ['Marta de López', 7, true],
  ['Melquiades Martínez', 7, false],
  ['Ivan Martínez', 7, false],
  ['Delia de Martínez', 7, false],
  ['Jamin Martínez', 7, false],
  ['Pablo', 7, false],
  ['Alberta', 7, false],
  ['Fanny Patricia', 7, false],
  ['Victor Pavon', 7, false],
  ['Arturo Genaro', 7, false],
  ['Ismael Chavez', 7, false],
  ['Lucila de Chavez', 7, false],
  ['Alejandra Manjarrez', 7, false],
  ['Heidy Mtz Manjarrez', 7, false]
];
const SEED_FLAG = 'puebloNuevoGruposV1';
function normName(n) {
  return String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}
/* Agrega los miembros que falten sin duplicar (por nombre normalizado y grupo).
   Si la persona ya existe, solo completa su grupo y su marca si no los tenía. */
function ensureSeedMembers(st) {
  if (!st || st[SEED_FLAG]) return false;
  if (!Array.isArray(st.publishers)) st.publishers = [];
  SEED_MEMBERS.forEach(([name, group, marked], i) => {
    const key = normName(name);
    const sameName = st.publishers.filter((x) => normName(x.name) === key);
    const exact = sameName.find((x) => Number(x.group) === group);
    if (exact) {
      if (exact.marked === undefined) exact.marked = marked;
      return;
    }
    /* Nombre ya presente sin grupo (cargado a mano): se le pone este grupo, sin duplicar. */
    const noGroup = sameName.find((x) => !x.group);
    if (noGroup) {
      noGroup.group = group;
      if (noGroup.marked === undefined) noGroup.marked = marked;
      return;
    }
    st.publishers.push({ id: 'pn-' + (i + 1), name, category: 'Publicadores', group, marked });
  });
  (st.programs || []).forEach((pr) => { if (!pr.congregation) pr.congregation = 'Pueblo Nuevo'; });
  st[SEED_FLAG] = true;
  return true;
}

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function part(section, title, minutes, category) {
  return { id: uid(), section, title, minutes: minutes || 0, category: category || 'Todos', personId: '', assistantId: '' };
}
function templateParts(template) {
  if (template === 'finde') return [
    part('Apertura', 'Presidente', 0, 'Ancianos'),
    part('Apertura', 'Canción y oración', 5),
    part('Discurso público', 'Tema del discurso público', 30),
    part('Discurso público', 'Discursante y congregación', 0),
    part('Discurso público', 'Hospitalidad', 0),
    part('Estudio de La Atalaya', 'Canción intermedia', 5),
    part('Estudio de La Atalaya', 'Conductor de La Atalaya', 60, 'Ancianos'),
    part('Estudio de La Atalaya', 'Lector de La Atalaya', 0),
    part('Cierre', 'Anuncios', 0, 'Ancianos'),
    part('Cierre', 'Canción y oración final', 5)
  ];
  if (template === 'tecnicas') return [
    part('Tareas técnicas', 'Acomodadores — entrada', 0),
    part('Tareas técnicas', 'Acomodadores — auditorio', 0),
    part('Tareas técnicas', 'Micrófono 1', 0),
    part('Tareas técnicas', 'Micrófono 2', 0),
    part('Tareas técnicas', 'Audio y video', 0),
    part('Tareas técnicas', 'Plataforma', 0),
    part('Tareas técnicas', 'Limpieza del Salón (grupo)', 0),
    part('Tareas técnicas', 'Limpieza de baños', 0),
    part('Tareas técnicas', 'Recepción / literatura', 0)
  ];
  return [
    part('Apertura', 'Presidente', 0, 'Ancianos'),
    part('Apertura', 'Canción y oración', 5),
    part('Apertura', 'Palabras de introducción', 1, 'Ancianos'),
    part('Tesoros de la Biblia', 'Discurso de Tesoros', 10, 'Ancianos'),
    part('Tesoros de la Biblia', 'Busquemos perlas escondidas', 10),
    part('Tesoros de la Biblia', 'Lectura de la Biblia', 4),
    part('Seamos mejores maestros', 'Primera conversación', 3),
    part('Seamos mejores maestros', 'Revisita', 4),
    part('Seamos mejores maestros', 'Curso bíblico', 5),
    part('Nuestra vida cristiana', 'Canción', 5),
    part('Nuestra vida cristiana', 'Parte de vida cristiana', 15),
    part('Nuestra vida cristiana', 'Estudio bíblico de la congregación — conductor', 30, 'Ancianos'),
    part('Nuestra vida cristiana', 'Estudio bíblico de la congregación — lector', 0),
    part('Cierre', 'Palabras de conclusión', 3, 'Ancianos'),
    part('Cierre', 'Canción y oración', 5)
  ];
}
function defaultParts() { return templateParts('vida'); }

function newProgram(title, template, weekStart) {
  template = TEMPLATES[template] ? template : 'vida';
  return { id: uid(), title: title || 'Programa de la semana', date: weekStart || '', weekStart: weekStart || '', template, congregation: 'Pueblo Nuevo', parts: templateParts(template) };
}

/* Responsabilidades: listas propias, editables y asignables. semana: 0=mensual, 1-4. */
const ROLE_INFO = {
  coordinador: { name: 'Coordinador del cuerpo de ancianos', hint: 'Supervisa acomodadores, coordinador de discursos públicos, audio y video, presidentes del discurso público, lectores de La Atalaya y anuncios.' },
  secretario: { name: 'Secretario', hint: 'Archivos, informes de servicio, tarjetas de publicador e informe mensual de la congregación.' },
  servicio: { name: 'Superintendente de servicio', hint: 'Reuniones para el servicio del campo, grupos de predicación, territorios y publicaciones.' }
};
function roleTask(title, detail, week) { return { id: uid(), title, detail: detail || '', week: week || 0, personId: '', done: false }; }
function defaultResponsibilities() {
  return {
    coordinador: [
      roleTask('Presidentes del discurso público', 'Programa de las 4 semanas', 0),
      roleTask('Lectores de La Atalaya', 'Programa de las 4 semanas', 0),
      roleTask('Coordinador de discursos públicos', 'Discursantes visitantes y hospitalidad', 0),
      roleTask('Acomodadores', 'Supervisar el programa semanal', 1),
      roleTask('Audio y video', 'Supervisar el programa semanal', 2),
      roleTask('Anuncios', 'Revisar y preparar anuncios', 3),
      roleTask('Programa completo al tablero', 'Publicar las 4 semanas', 4)
    ],
    secretario: [
      roleTask('Recordar informes de servicio', 'Avisar a los grupos de predicación', 1),
      roleTask('Recoger informes de los grupos', 'Revisar que no falte ninguno', 2),
      roleTask('Tarjetas de publicador', 'Actualizar registros', 3),
      roleTask('Informe mensual de la congregación', 'Preparar y enviar', 4),
      roleTask('Archivos y correspondencia', 'Guardar cartas y documentos', 0)
    ],
    servicio: [
      roleTask('Reuniones para el servicio del campo', 'Horarios y conductores por grupo', 0),
      roleTask('Salida al servicio — Grupo 1 y 2', '', 1),
      roleTask('Salida al servicio — Grupo 3 y 4', '', 2),
      roleTask('Salida al servicio — Grupo 5 y 6', '', 3),
      roleTask('Salida al servicio — Grupo 7', '', 4),
      roleTask('Territorios', 'Asignación y registro de territorios', 0),
      roleTask('Publicaciones', 'Pedidos y existencias', 0)
    ]
  };
}
function ensureState(st) {
  if (!Array.isArray(st.categories) || !st.categories.length) st.categories = DEFAULT_CATEGORIES.slice();
  if (!Array.isArray(st.publishers)) st.publishers = [];
  if (!['clasico','bloques','moderno','ilustrado'].includes(st.style)) st.style = 'clasico';
  (st.programs || []).forEach((pr) => {
    if (!TEMPLATES[pr.template]) pr.template = 'vida';
    if (!Array.isArray(pr.parts)) pr.parts = templateParts(pr.template);
    if (pr.weekStart === undefined) pr.weekStart = '';
  });
  if (!st.responsibilities || typeof st.responsibilities !== 'object') st.responsibilities = defaultResponsibilities();
  Object.keys(ROLE_INFO).forEach((k) => { if (!Array.isArray(st.responsibilities[k])) st.responsibilities[k] = []; });
  if (!st.monthStart) st.monthStart = '';
  if (!TEMPLATES[st.monthTemplate]) st.monthTemplate = 'vida';
  if (!ROLE_INFO[st.currentRole]) st.currentRole = 'coordinador';
  return st;
}

let state = load();
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.programs) && s.programs.length) {
        const seeded = ensureSeedMembers(s);
        ensureState(s);
        try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
        return s;
      }
    }
  } catch (e) { /* datos dañados: empezar de nuevo */ }
  const prog = newProgram();
  const fresh = ensureState({ programs: [prog], publishers: [], categories: DEFAULT_CATEGORIES.slice(), currentProgramId: prog.id, style: 'clasico' });
  ensureSeedMembers(fresh);
  return fresh;
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function program() { return state.programs.find((p) => p.id === state.currentProgramId) || state.programs[0]; }
function publisherName(id) { const p = state.publishers.find((x) => x.id === id); return p ? p.name : ''; }

function repeatedIds(prog) {
  const count = {};
  prog.parts.forEach((part) => {
    [part.personId, part.assistantId].forEach((id) => { if (id) count[id] = (count[id] || 0) + 1; });
  });
  return new Set(Object.keys(count).filter((id) => count[id] > 1));
}

/* ---------- Render: programa ---------- */
const $ = (id) => document.getElementById(id);

function renderProgramSelect() {
  $('programSelect').innerHTML = state.programs
    .map((p) => '<option value="' + p.id + '"' + (p.id === state.currentProgramId ? ' selected' : '') + '>' + esc(p.title || 'Sin título') + '</option>')
    .join('');
}

function personOptions(selected, category) {
  const list = state.publishers.filter((p) => !category || category === 'Todos' || p.category === category);
  let html = '<option value="">— Sin asignar —</option>';
  html += list.map((p) => '<option value="' + p.id + '"' + (p.id === selected ? ' selected' : '') + '>' + esc(p.name) + (p.group ? ' · Grupo ' + esc(p.group) : '') + '</option>').join('');
  if (selected && !list.some((p) => p.id === selected)) {
    html += '<option value="' + selected + '" selected>' + esc(publisherName(selected)) + '</option>';
  }
  return html;
}

function renderParts() {
  const prog = program();
  const repeated = repeatedIds(prog);
  $('partsList').innerHTML = prog.parts.map((part, i) => {
    const isRep = repeated.has(part.personId) || repeated.has(part.assistantId);
    const catOptions = ['Todos'].concat(state.categories)
      .map((c) => '<option' + (c === part.category ? ' selected' : '') + '>' + esc(c) + '</option>').join('');
    const secOptions = SECTIONS.map((s) => '<option' + (s === part.section ? ' selected' : '') + '>' + esc(s) + '</option>').join('');
    return '<div class="part' + (isRep ? ' repeated' : '') + '" data-id="' + part.id + '">' +
      '<div class="part-top">' +
        '<select class="section" data-field="section" aria-label="Sección">' + secOptions + '</select>' +
        '<input class="title" data-field="title" type="text" value="' + esc(part.title) + '" placeholder="Título de la parte" aria-label="Título">' +
        (isRep ? '<span class="badge">Repetido</span>' : '') +
      '</div>' +
      '<div class="part-grid">' +
        '<input data-field="minutes" type="number" min="0" value="' + esc(part.minutes) + '" aria-label="Minutos" title="Minutos">' +
        '<select data-field="category" aria-label="Categoría">' + catOptions + '</select>' +
        '<select data-field="personId" aria-label="Asignado">' + personOptions(part.personId, part.category) + '</select>' +
        '<select data-field="assistantId" aria-label="Ayudante">' + personOptions(part.assistantId, 'Todos') + '</select>' +
      '</div>' +
      '<div class="part-actions">' +
        '<button class="icon-btn" data-act="up" type="button" ' + (i === 0 ? 'disabled' : '') + '>↑ Subir</button>' +
        '<button class="icon-btn" data-act="down" type="button" ' + (i === prog.parts.length - 1 ? 'disabled' : '') + '>↓ Bajar</button>' +
        '<button class="icon-btn" data-act="del" type="button">Borrar parte</button>' +
      '</div></div>';
  }).join('') || '<p class="empty">No hay partes. Agrega la primera con «Agregar parte».</p>';
  renderWarnings();
}

function renderWarnings() {
  const prog = program();
  const names = Array.from(repeatedIds(prog)).map(publisherName).filter(Boolean);
  const html = names.length
    ? '⚠ Repetido en este programa: <strong>' + names.map(esc).join(', ') + '</strong>. Revisa las partes marcadas en rojo.'
    : '';
  ['repeatWarning', 'repeatWarning2'].forEach((id) => { const el = $(id); el.innerHTML = html; el.hidden = !names.length; });
}

function renderProgramFields() {
  const prog = program();
  $('programTitle').value = prog.title || '';
  $('programDate').value = prog.date || '';
  $('programCong').value = prog.congregation || '';
  if ($('templateSelect')) $('templateSelect').value = prog.template || 'vida';
  renderProgramSelect();
  renderParts();
}

/* ---------- Render: publicadores ---------- */
function renderPublishers() {
  $('pubCategory').innerHTML = state.categories.map((c) => '<option>' + esc(c) + '</option>').join('');
  $('categoryList').innerHTML = state.categories.map((c) =>
    '<span class="chip">' + esc(c) + '<button type="button" data-cat="' + esc(c) + '" aria-label="Borrar categoría">×</button></span>').join('');
  const filterEl = $('pubGroupFilter');
  const filter = filterEl ? filterEl.value : '';
  const groupOptions = (selected) => '<option value="">Sin grupo</option>' + [1, 2, 3, 4, 5, 6, 7]
    .map((g) => '<option value="' + g + '"' + (Number(selected) === g ? ' selected' : '') + '>Grupo ' + g + '</option>').join('');
  const visible = state.publishers
    .filter((p) => !filter || Number(p.group) === Number(filter))
    .slice()
    .sort((a, b) => ((Number(a.group) || 99) - (Number(b.group) || 99)) || a.name.localeCompare(b.name, 'es'));
  $('publisherList').innerHTML = visible.length
    ? visible.map((p) =>
        '<div class="pub-row"><div class="pub-main">' +
          '<div class="pub-name' + (p.marked ? ' marked' : '') + '">' + esc(p.name) + '</div>' +
          '<div class="pub-cat">' + esc(p.category) + (p.group ? ' · Grupo de predicación ' + esc(p.group) : '') + '</div>' +
          '<div class="pub-controls">' +
            '<select data-pub-cat="' + p.id + '" aria-label="Categoría de ' + esc(p.name) + '">' +
              state.categories.map((c) => '<option' + (c === p.category ? ' selected' : '') + '>' + esc(c) + '</option>').join('') +
            '</select>' +
            '<select data-pub-group="' + p.id + '" aria-label="Grupo de predicación de ' + esc(p.name) + '">' + groupOptions(p.group) + '</select>' +
          '</div></div>' +
        '<button class="icon-btn" type="button" data-del-pub="' + p.id + '">Borrar</button></div>').join('')
    : '<p class="empty">' + (state.publishers.length ? 'Nadie en ese grupo todavía.' : 'Todavía no hay publicadores. Agrega el primero arriba.') + '</p>';
  const countEl = $('pubCount');
  if (countEl) countEl.textContent = state.publishers.length + ' publicador(es) en total' + (filter ? ' · ' + visible.length + ' en el Grupo ' + filter : '');
}

/* ---------- Vista previa ---------- */
function weekLabel(prog) {
  if (!prog.date) return '';
  const d = new Date(prog.date + 'T12:00:00');
  return d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function previewHTML() {
  const prog = program();
  const repeated = repeatedIds(prog);
  const who = (part) => {
    if (!part.personId) return '<span class="unassigned">Sin asignar</span>';
    let h = '<span' + (repeated.has(part.personId) ? ' class="rep"' : '') + '>' + esc(publisherName(part.personId)) + '</span>';
    if (part.assistantId) h += ' <span class="asst">con <span' + (repeated.has(part.assistantId) ? ' class="rep"' : '') + '>' + esc(publisherName(part.assistantId)) + '</span></span>';
    return h;
  };
  let body = '';
  orderedSections(prog).forEach((sec) => {
    const parts = prog.parts.filter((p) => p.section === sec);
    if (!parts.length) return;
    body += '<div class="sec"><h3>' + esc(sec) + '</h3>' + parts.map((part) =>
      '<div class="line"><span class="t">' + esc(part.title) + (part.minutes ? ' <span class="mins">(' + esc(part.minutes) + ' min.)</span>' : '') + '</span>' +
      '<span class="who">' + who(part) + '</span></div>').join('') + '</div>';
  });
  const head = (prog.congregation ? '<div class="cong">' + esc(prog.congregation) + '</div>' : '') +
    '<h2>' + esc(TEMPLATES[prog.template] || 'Vida y Ministerio') + '</h2><p class="week">' + esc(prog.title || '') + (weekLabel(prog) ? ' · ' + esc(weekLabel(prog)) : '') + '</p>';
  if (state.style === 'ilustrado') {
    return '<div class="sheet ilustrado"><div class="head">' + head + '</div><div class="body">' + body + '</div></div>';
  }
  return '<div class="sheet ' + state.style + '">' + head + body + '</div>';
}

function renderPreview() {
  $('preview').innerHTML = previewHTML();
  document.querySelectorAll('#stylePicker button').forEach((b) => b.classList.toggle('active', b.dataset.style === state.style));
  renderWarnings();
}

function renderAll() { renderProgramFields(); renderPublishers(); renderPreview(); renderMonth(); renderRoles(); }


function orderedSections(prog) {
  const present = [];
  prog.parts.forEach((p) => { if (!present.includes(p.section)) present.push(p.section); });
  return SECTIONS.filter((x) => present.includes(x)).concat(present.filter((x) => !SECTIONS.includes(x)));
}
function parseDate(v) { const d = new Date((v || '') + 'T12:00:00'); return isNaN(d) ? null : d; }
function fmtDate(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
function mondayOf(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); const diff = (x.getDay() + 6) % 7; return addDays(x, -diff); }
function weekRangeLabel(start) {
  const end = addDays(start, 6);
  const f = (d, opts) => d.toLocaleDateString('es', opts);
  if (start.getMonth() === end.getMonth()) return 'Semana del ' + start.getDate() + ' al ' + end.getDate() + ' de ' + f(end, { month: 'long', year: 'numeric' });
  return 'Semana del ' + start.getDate() + ' de ' + f(start, { month: 'long' }) + ' al ' + end.getDate() + ' de ' + f(end, { month: 'long', year: 'numeric' });
}
function monthWeeks() {
  const start = parseDate(state.monthStart) || mondayOf(new Date());
  return [0, 1, 2, 3].map((i) => addDays(mondayOf(start), i * 7));
}
function programForWeek(start, template) {
  const key = fmtDate(start);
  return state.programs.find((p) => p.template === template && p.weekStart === key) ||
    state.programs.find((p) => p.template === template && p.date && fmtDate(mondayOf(parseDate(p.date))) === key);
}
function createMonth() {
  let created = 0;
  monthWeeks().forEach((start) => {
    let prog = programForWeek(start, state.monthTemplate);
    if (!prog) {
      prog = newProgram(weekRangeLabel(start), state.monthTemplate, fmtDate(start));
      prog.congregation = program().congregation || 'Pueblo Nuevo';
      state.programs.push(prog); created++;
    } else {
      prog.weekStart = fmtDate(start);
      if (!prog.date) prog.date = fmtDate(start);
    }
  });
  save(); renderAll();
  alert(created ? 'Se crearon ' + created + ' semana(s). Ya tienes las 4 semanas de la página.' : 'Las 4 semanas ya existían; no se duplicó nada.');
}
function whoHTML(prog, part) {
  const repeated = repeatedIds(prog);
  if (!part.personId) return '<span class="unassigned">Sin asignar</span>';
  let h = '<span' + (repeated.has(part.personId) ? ' class="rep"' : '') + '>' + esc(publisherName(part.personId)) + '</span>';
  if (part.assistantId) h += ' con <span' + (repeated.has(part.assistantId) ? ' class="rep"' : '') + '>' + esc(publisherName(part.assistantId)) + '</span>';
  return h;
}
function renderMonth() {
  const startEl = $('monthStart'), tplEl = $('monthTemplate');
  if (!startEl) return;
  if (!state.monthStart) state.monthStart = fmtDate(mondayOf(new Date()));
  startEl.value = state.monthStart; tplEl.value = state.monthTemplate;
  const weeks = monthWeeks();
  $('monthPreview').innerHTML = '<div class="month-sheet"><div class="sheet cong" style="text-align:center;color:#666;text-transform:uppercase;font-size:13px">' + esc(program().congregation || 'Pueblo Nuevo') + '</div>' +
    '<h2>' + esc(TEMPLATES[state.monthTemplate]) + ' · 4 semanas</h2>' +
    '<p style="text-align:center;color:#666;margin:0">' + esc(weekRangeLabel(weeks[0])) + ' — ' + esc(weekRangeLabel(weeks[3])) + '</p>' +
    '<div class="month-grid">' + weeks.map((start) => {
      const prog = programForWeek(start, state.monthTemplate);
      if (!prog) return '<div class="week-box"><h3>' + esc(weekRangeLabel(start)) + '</h3><p class="empty">Semana sin crear. Toca «Crear / completar las 4 semanas».</p></div>';
      const body = orderedSections(prog).map((sec) =>
        '<div class="sec"><h4>' + esc(sec) + '</h4>' + prog.parts.filter((x) => x.section === sec).map((part) =>
          '<div class="line"><span>' + esc(part.title) + (part.minutes ? ' (' + esc(part.minutes) + ' min.)' : '') + '</span><span class="who">' + whoHTML(prog, part) + '</span></div>').join('') + '</div>').join('');
      return '<div class="week-box"><h3>' + esc(weekRangeLabel(start)) + '</h3>' + body +
        '<p class="no-print" style="margin:10px 0 0"><button class="btn" type="button" data-edit-program="' + prog.id + '">Editar esta semana</button></p></div>';
    }).join('') + '</div></div>';
}
function downloadMonthPNG() {
  const weeks = monthWeeks();
  const scale = 2, W = 1600, colW = 380, pad = 30;
  const cols = weeks.map((start) => {
    const prog = programForWeek(start, state.monthTemplate);
    const lines = [weekRangeLabel(start)];
    if (!prog) lines.push('Sin crear');
    else orderedSections(prog).forEach((sec) => {
      lines.push(sec.toUpperCase());
      prog.parts.filter((x) => x.section === sec).forEach((part) => {
        lines.push(part.title + ': ' + (part.personId ? publisherName(part.personId) : 'Sin asignar') + (part.assistantId ? ' con ' + publisherName(part.assistantId) : ''));
      });
    });
    return lines;
  });
  const H = 150 + Math.max.apply(null, cols.map((c) => c.length)) * 26 + 40;
  const canvas = document.createElement('canvas'); canvas.width = W * scale; canvas.height = H * scale;
  const ctx = canvas.getContext('2d'); ctx.scale(scale, scale);
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#08424f'; ctx.textAlign = 'center'; ctx.font = 'bold 34px Arial';
  ctx.fillText(TEMPLATES[state.monthTemplate] + ' · 4 semanas', W / 2, 58);
  ctx.font = '19px Arial'; ctx.fillStyle = '#666';
  ctx.fillText((program().congregation || 'Pueblo Nuevo') + ' · ' + weekRangeLabel(weeks[0]), W / 2, 92);
  ctx.textAlign = 'left';
  cols.forEach((lines, ci) => {
    const x = pad + ci * (colW + 12); let y = 140;
    ctx.strokeStyle = '#cfdde2'; ctx.strokeRect(x - 8, 112, colW, H - 140);
    lines.forEach((line, i) => {
      ctx.fillStyle = i === 0 ? '#0b5a6b' : (line === line.toUpperCase() && line.length > 3 ? '#08424f' : '#1a1a1a');
      ctx.font = (i === 0 || (line === line.toUpperCase() && line.length > 3) ? 'bold ' : '') + '16px Arial';
      let text = line; while (ctx.measureText(text).width > colW - 16 && text.length > 4) text = text.slice(0, -2);
      if (text !== line) text += '…';
      ctx.fillText(text, x, y); y += 26;
    });
  });
  const a = document.createElement('a'); a.download = 'programa-4-semanas.png'; a.href = canvas.toDataURL('image/png'); a.click();
}

/* ---------- Responsabilidades ---------- */
function renderRoles(previewOnly) {
  const sel = $('roleSelect'); if (!sel) return;
  sel.value = state.currentRole;
  $('roleHint').textContent = ROLE_INFO[state.currentRole].hint;
  const tasks = state.responsibilities[state.currentRole];
  if (!previewOnly) $('roleTasks').innerHTML = tasks.length ? tasks.map((t) =>
    '<div class="role-task" data-task="' + t.id + '">' +
      '<div class="role-task-grid">' +
        '<input data-rfield="title" type="text" value="' + esc(t.title) + '" placeholder="Tarea" aria-label="Tarea">' +
        '<input data-rfield="detail" type="text" value="' + esc(t.detail) + '" placeholder="Detalle" aria-label="Detalle">' +
        '<select data-rfield="week" aria-label="Semana">' +
          '<option value="0"' + (!t.week ? ' selected' : '') + '>Mensual / continuo</option>' +
          [1,2,3,4].map((w) => '<option value="' + w + '"' + (Number(t.week) === w ? ' selected' : '') + '>Semana ' + w + '</option>').join('') +
        '</select>' +
        '<select data-rfield="personId" aria-label="Asignado">' + personOptions(t.personId, 'Todos') + '</select>' +
      '</div>' +
      '<div class="row wrap" style="margin-top:8px"><label><input data-rfield="done" type="checkbox"' + (t.done ? ' checked' : '') + ' style="width:auto"> Hecho</label>' +
      '<button class="icon-btn" type="button" data-del-task="' + t.id + '">Borrar tarea</button></div>' +
    '</div>').join('') : '<p class="empty">No hay tareas. Agrega la primera.</p>';
  const weeks = monthWeeks();
  const box = (title, list) => '<div class="week-box"><h3>' + esc(title) + '</h3>' +
    (list.length ? list.map((t) => '<div class="line"><span class="' + (t.done ? 'done' : '') + '">' + esc(t.title) + (t.detail ? ' — ' + esc(t.detail) : '') + '</span><span class="who">' + (t.personId ? esc(publisherName(t.personId)) : '<span class="unassigned">Sin asignar</span>') + '</span></div>').join('') : '<p class="empty">Sin tareas</p>') + '</div>';
  $('rolePreview').innerHTML = '<div class="role-sheet"><h2>' + esc(ROLE_INFO[state.currentRole].name) + '</h2>' +
    '<p style="text-align:center;color:#666;margin:0">4 semanas · ' + esc(weekRangeLabel(weeks[0])) + '</p>' +
    '<div class="role-grid">' + [1,2,3,4].map((w) => box('Semana ' + w + ' · ' + weeks[w-1].getDate() + '/' + (weeks[w-1].getMonth()+1), tasks.filter((t) => Number(t.week) === w))).join('') + '</div>' +
    '<div style="margin-top:12px">' + box('Mensual / continuo', tasks.filter((t) => !Number(t.week))) + '</div></div>';
}

/* ---------- Asignación automática ---------- */
function autoAssign() {
  const prog = program();
  if (!state.publishers.length) { alert('Primero agrega publicadores en la pestaña Publicadores.'); return; }
  const usedInProgram = new Set();
  prog.parts.forEach((p) => { if (p.personId) usedInProgram.add(p.personId); if (p.assistantId) usedInProgram.add(p.assistantId); });
  const totalUse = {};
  state.programs.forEach((pr) => pr.parts.forEach((p) => {
    if (p.personId) totalUse[p.personId] = (totalUse[p.personId] || 0) + 1;
    if (p.assistantId) totalUse[p.assistantId] = (totalUse[p.assistantId] || 0) + 1;
  }));
  let filled = 0;
  prog.parts.forEach((part) => {
    if (part.personId) return;
    const pool = state.publishers.filter((p) => part.category === 'Todos' || p.category === part.category);
    if (!pool.length) return;
    const sorted = pool.slice().sort((a, b) => {
      const ra = usedInProgram.has(a.id) ? 1 : 0, rb = usedInProgram.has(b.id) ? 1 : 0;
      if (ra !== rb) return ra - rb;
      return (totalUse[a.id] || 0) - (totalUse[b.id] || 0);
    });
    part.personId = sorted[0].id;
    usedInProgram.add(sorted[0].id);
    totalUse[sorted[0].id] = (totalUse[sorted[0].id] || 0) + 1;
    filled++;
  });
  save(); renderParts(); renderPreview();
  alert(filled ? 'Se asignaron ' + filled + ' parte(s) en automático.' : 'No había partes sin asignar con publicadores de esa categoría.');
}

/* ---------- Imagen PNG de alta resolución ---------- */
function downloadPNG() {
  const prog = program();
  const repeated = repeatedIds(prog);
  const scale = 3, W = 900, pad = 56;
  const lines = [];
  orderedSections(prog).forEach((sec) => {
    const parts = prog.parts.filter((p) => p.section === sec);
    if (!parts.length) return;
    lines.push({ type: 'sec', text: sec.toUpperCase() });
    parts.forEach((part) => {
      const who = part.personId
        ? publisherName(part.personId) + (part.assistantId ? ' con ' + publisherName(part.assistantId) : '')
        : 'Sin asignar';
      lines.push({ type: 'part', text: part.title + (part.minutes ? ' (' + part.minutes + ' min.)' : ''), who, rep: repeated.has(part.personId) || repeated.has(part.assistantId) });
    });
  });
  const headH = state.style === 'ilustrado' ? 210 : 170;
  const H = headH + lines.reduce((h, l) => h + (l.type === 'sec' ? 58 : 40), 0) + 60;
  const canvas = document.createElement('canvas');
  canvas.width = W * scale; canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
  const accent = { clasico: '#0b5a6b', bloques: '#0b5a6b', moderno: '#0b5a6b', ilustrado: '#b97e00' }[state.style];
  if (state.style === 'ilustrado') {
    const g = ctx.createLinearGradient(0, 0, W, headH);
    g.addColorStop(0, '#0b5a6b'); g.addColorStop(1, '#12809a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, headH);
    ctx.fillStyle = '#ffffff';
  } else {
    ctx.fillStyle = '#08424f';
  }
  ctx.textAlign = 'center';
  let y = 58;
  if (prog.congregation) { ctx.font = '600 19px Arial'; ctx.fillText(prog.congregation.toUpperCase(), W / 2, y); y += 14; }
  ctx.font = 'bold 40px Arial'; ctx.fillText(TEMPLATES[prog.template] || 'Vida y Ministerio', W / 2, y + 34);
  ctx.font = '21px Arial';
  ctx.fillStyle = state.style === 'ilustrado' ? 'rgba(255,255,255,.9)' : '#666666';
  ctx.fillText((prog.title || '') + (weekLabel(prog) ? ' · ' + weekLabel(prog) : ''), W / 2, y + 72);
  y = headH + 10;
  ctx.textAlign = 'left';
  lines.forEach((l) => {
    if (l.type === 'sec') {
      y += 38;
      if (state.style === 'bloques') { ctx.fillStyle = '#eef5f7'; ctx.fillRect(pad - 16, y - 30, W - 2 * pad + 32, 46); }
      ctx.fillStyle = accent; ctx.font = 'bold 21px Arial';
      ctx.fillText(l.text, pad, y);
      if (state.style === 'clasico') { ctx.fillRect(pad, y + 10, W - 2 * pad, 2); }
      y += 20;
    } else {
      y += 34;
      ctx.fillStyle = '#1a1a1a'; ctx.font = '21px Arial';
      ctx.fillText(l.text, pad, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = l.rep ? '#c62828' : (l.who === 'Sin asignar' ? '#b26a00' : '#1a1a1a');
      ctx.font = 'bold 21px Arial';
      ctx.fillText(l.who, W - pad, y);
      ctx.textAlign = 'left';
      ctx.strokeStyle = '#e4e4e4'; ctx.beginPath(); ctx.moveTo(pad, y + 12); ctx.lineTo(W - pad, y + 12); ctx.stroke();
      y += 6;
    }
  });
  const a = document.createElement('a');
  a.download = 'programa-vida-y-ministerio.png';
  a.href = canvas.toDataURL('image/png');
  a.click();
}

/* ---------- Programa oficial en jw.org ---------- */
function officialUrl() {
  const prog = program();
  const d = prog.date ? new Date(prog.date + 'T12:00:00') : new Date();
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - dayNum + 3);
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
  const week = 1 + Math.round(((date - firstThursday) / 86400000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7);
  return 'https://wol.jw.org/es/wol/meetings/r4/lp-s/' + date.getUTCFullYear() + '/' + week;
}

/* ---------- Eventos ---------- */
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + tab.dataset.tab));
    if (tab.dataset.tab === 'vista') renderPreview();
    if (tab.dataset.tab === 'mes') renderMonth();
    if (tab.dataset.tab === 'responsabilidades') renderRoles();
  });
});

$('programSelect').addEventListener('change', (e) => { state.currentProgramId = e.target.value; save(); renderProgramFields(); renderPreview(); });
$('programTitle').addEventListener('input', (e) => { program().title = e.target.value; save(); renderProgramSelect(); renderPreview(); });
$('programDate').addEventListener('change', (e) => { program().date = e.target.value; save(); renderPreview(); });
$('programCong').addEventListener('input', (e) => { program().congregation = e.target.value; save(); renderPreview(); });

$('btnNewProgram').addEventListener('click', () => {
  const p = newProgram('Programa de la semana', $('templateSelect').value);
  p.congregation = program().congregation || '';
  state.programs.push(p); state.currentProgramId = p.id; save(); renderAll();
});
$('btnApplyTemplate').addEventListener('click', () => {
  const tpl = $('templateSelect').value;
  if (!confirm('Se reemplazan las partes de este programa por la plantilla «' + TEMPLATES[tpl] + '» y se pierden las asignaciones de estas partes. ¿Continuar?')) return;
  program().template = tpl; program().parts = templateParts(tpl);
  save(); renderAll();
});
$('btnDuplicate').addEventListener('click', () => {
  const copy = JSON.parse(JSON.stringify(program()));
  copy.id = uid(); copy.title = (copy.title || 'Programa') + ' (copia)';
  copy.parts.forEach((part) => { part.id = uid(); });
  state.programs.push(copy); state.currentProgramId = copy.id; save(); renderAll();
});
$('btnDeleteProgram').addEventListener('click', () => {
  if (state.programs.length === 1) { alert('Debe quedar al menos un programa.'); return; }
  if (!confirm('¿Borrar este programa?')) return;
  state.programs = state.programs.filter((p) => p.id !== state.currentProgramId);
  state.currentProgramId = state.programs[0].id; save(); renderAll();
});

$('btnAddPart').addEventListener('click', () => {
  program().parts.push({ id: uid(), section: 'Seamos mejores maestros', title: 'Nueva parte', minutes: 5, category: 'Todos', personId: '', assistantId: '' });
  save(); renderParts(); renderPreview();
});
$('btnAuto').addEventListener('click', autoAssign);
$('btnClearAssign').addEventListener('click', () => {
  program().parts.forEach((p) => { p.personId = ''; p.assistantId = ''; });
  save(); renderParts(); renderPreview();
});

$('partsList').addEventListener('input', (e) => {
  const wrap = e.target.closest('.part'); if (!wrap) return;
  const part = program().parts.find((p) => p.id === wrap.dataset.id); if (!part) return;
  const field = e.target.dataset.field;
  part[field] = field === 'minutes' ? Number(e.target.value) || 0 : e.target.value;
  save();
  if (field === 'category' || field === 'personId' || field === 'assistantId' || field === 'section') renderParts();
  renderPreview();
});
$('partsList').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-act]'); if (!btn) return;
  const wrap = e.target.closest('.part');
  const parts = program().parts;
  const i = parts.findIndex((p) => p.id === wrap.dataset.id);
  if (btn.dataset.act === 'del') parts.splice(i, 1);
  if (btn.dataset.act === 'up' && i > 0) [parts[i - 1], parts[i]] = [parts[i], parts[i - 1]];
  if (btn.dataset.act === 'down' && i < parts.length - 1) [parts[i + 1], parts[i]] = [parts[i], parts[i + 1]];
  save(); renderParts(); renderPreview();
});

$('btnAddPub').addEventListener('click', () => {
  const name = $('pubName').value.trim();
  if (!name) { alert('Escribe el nombre del publicador.'); return; }
  state.publishers.push({ id: uid(), name, category: $('pubCategory').value, group: $('pubGroup').value ? Number($('pubGroup').value) : '', marked: false });
  $('pubName').value = '';
  save(); renderPublishers(); renderParts();
});
$('publisherList').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-del-pub]'); if (!btn) return;
  if (!confirm('¿Borrar este publicador? Se quitará de las asignaciones.')) return;
  state.publishers = state.publishers.filter((p) => p.id !== btn.dataset.delPub);
  state.programs.forEach((pr) => pr.parts.forEach((part) => {
    if (part.personId === btn.dataset.delPub) part.personId = '';
    if (part.assistantId === btn.dataset.delPub) part.assistantId = '';
  }));
  Object.values(state.responsibilities).forEach((list) => list.forEach((t) => { if (t.personId === btn.dataset.delPub) t.personId = ''; }));
  save(); renderPublishers(); renderParts(); renderPreview();
});
$('publisherList').addEventListener('change', (e) => {
  const catSel = e.target.closest('[data-pub-cat]');
  const groupSel = e.target.closest('[data-pub-group]');
  const id = catSel ? catSel.dataset.pubCat : (groupSel ? groupSel.dataset.pubGroup : '');
  const pub = state.publishers.find((x) => x.id === id);
  if (!pub) return;
  if (catSel) pub.category = catSel.value;
  if (groupSel) pub.group = groupSel.value ? Number(groupSel.value) : '';
  save(); renderPublishers(); renderParts();
});
$('pubGroupFilter').addEventListener('change', renderPublishers);
$('btnAddCategory').addEventListener('click', () => {
  const name = $('newCategory').value.trim();
  if (!name) return;
  if (!state.categories.includes(name)) state.categories.push(name);
  $('newCategory').value = '';
  save(); renderPublishers(); renderParts();
});
$('categoryList').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-cat]'); if (!btn) return;
  if (state.publishers.some((p) => p.category === btn.dataset.cat)) { alert('Esa categoría tiene publicadores; primero cámbialos o bórralos.'); return; }
  state.categories = state.categories.filter((c) => c !== btn.dataset.cat);
  save(); renderPublishers(); renderParts();
});

$('stylePicker').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-style]'); if (!btn) return;
  state.style = btn.dataset.style; save(); renderPreview();
});
/* ---------- Copia de seguridad ---------- */
$('btnBackup').addEventListener('click', () => {
  const copia = {
    app: 'Programa Congregación — Vida y Ministerio',
    version: 1,
    guardada: new Date().toISOString(),
    datos: state
  };
  const blob = new Blob([JSON.stringify(copia, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'programa-congregacion-copia-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$('btnRestore').addEventListener('click', () => $('backupFile').click());
$('backupFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  file.text().then((text) => {
    let datos;
    try {
      const parsed = JSON.parse(text);
      datos = parsed && parsed.datos ? parsed.datos : parsed;
    } catch (err) {
      alert('Ese archivo no es una copia válida de esta aplicación.');
      return;
    }
    if (!datos || !Array.isArray(datos.programs) || !datos.programs.length) {
      alert('Ese archivo no es una copia válida de esta aplicación.');
      return;
    }
    const pubs = Array.isArray(datos.publishers) ? datos.publishers.length : 0;
    if (!confirm('La copia trae ' + datos.programs.length + ' programa(s) y ' + pubs + ' publicador(es). Al restaurarla se reemplaza lo que hay ahora en este teléfono. ¿Continuar?')) return;
    state = ensureState({
      programs: datos.programs,
      publishers: Array.isArray(datos.publishers) ? datos.publishers : [],
      categories: Array.isArray(datos.categories) && datos.categories.length ? datos.categories : DEFAULT_CATEGORIES.slice(),
      currentProgramId: datos.programs.some((p) => p.id === datos.currentProgramId) ? datos.currentProgramId : datos.programs[0].id,
      style: ['clasico', 'bloques', 'moderno', 'ilustrado'].includes(datos.style) ? datos.style : 'clasico',
      responsibilities: datos.responsibilities,
      monthStart: datos.monthStart || '',
      monthTemplate: datos.monthTemplate || 'vida',
      currentRole: datos.currentRole || 'coordinador'
    });
    if (datos[SEED_FLAG]) state[SEED_FLAG] = true;
    ensureSeedMembers(state);
    save(); renderAll();
    alert('Copia restaurada: ' + state.programs.length + ' programa(s) y ' + state.publishers.length + ' publicador(es).');
  }).catch(() => alert('No se pudo leer ese archivo.'));
});


$('monthStart').addEventListener('change', (e) => { if (e.target.value) state.monthStart = fmtDate(mondayOf(parseDate(e.target.value))); save(); renderMonth(); renderRoles(); });
$('monthTemplate').addEventListener('change', (e) => { state.monthTemplate = e.target.value; save(); renderMonth(); });
$('btnCreateMonth').addEventListener('click', createMonth);
$('btnPngMonth').addEventListener('click', downloadMonthPNG);
$('monthPreview').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-edit-program]'); if (!btn) return;
  state.currentProgramId = btn.dataset.editProgram; save(); renderAll();
  document.querySelector('[data-tab="programa"]').click();
});
$('roleSelect').addEventListener('change', (e) => { state.currentRole = e.target.value; save(); renderRoles(); });
$('btnAddRoleTask').addEventListener('click', () => { state.responsibilities[state.currentRole].push(roleTask('Nueva tarea', '', 0)); save(); renderRoles(); });
$('roleTasks').addEventListener('input', (e) => {
  const wrap = e.target.closest('[data-task]'); if (!wrap) return;
  const t = state.responsibilities[state.currentRole].find((x) => x.id === wrap.dataset.task); if (!t) return;
  const f = e.target.dataset.rfield;
  t[f] = f === 'week' ? Number(e.target.value) : (f === 'done' ? e.target.checked : e.target.value);
  save(); renderRoles(f === 'title' || f === 'detail');
});
$('roleTasks').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-del-task]'); if (!btn) return;
  if (!confirm('¿Borrar esta tarea?')) return;
  state.responsibilities[state.currentRole] = state.responsibilities[state.currentRole].filter((t) => t.id !== btn.dataset.delTask);
  save(); renderRoles();
});
function printMode(mode) {
  document.body.classList.remove('print-month', 'print-role');
  if (mode) document.body.classList.add(mode);
  window.print();
  setTimeout(() => document.body.classList.remove('print-month', 'print-role'), 500);
}
$('btnPrintMonth').addEventListener('click', () => printMode('print-month'));
$('btnPrintRole').addEventListener('click', () => printMode('print-role'));

$('btnPrint').addEventListener('click', () => printMode(''));
$('btnPng').addEventListener('click', downloadPNG);
$('btnOfficial').addEventListener('click', () => window.open(officialUrl(), '_blank', 'noopener'));

renderAll();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
