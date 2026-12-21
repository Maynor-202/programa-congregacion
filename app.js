'use strict';

const STORE_KEY = 'programaCongregacion_v1';
const SECTIONS = ['Apertura', 'Tesoros de la Biblia', 'Seamos mejores maestros', 'Nuestra vida cristiana', 'Discurso público', 'Estudio de La Atalaya', 'Tareas técnicas', 'Cierre'];
const TEMPLATES = { vida: 'Vida y Ministerio', finde: 'Fin de semana', tecnicas: 'Tareas técnicas' };
const SECTION_BAR = {
  'Tesoros de la Biblia': 'bar-tesoros',
  'Seamos mejores maestros': 'bar-maestros',
  'Nuestra vida cristiana': 'bar-vida',
  'Discurso público': 'bar-discurso',
  'Estudio de La Atalaya': 'bar-vida',
  'Tareas técnicas': 'bar-maestros'
};
const DEFAULT_CATEGORIES = ['Ancianos', 'Siervos ministeriales', 'Publicadores', 'Publicadoras'];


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
/* Categorías según el usuario (2026-12-20): ancianos y siervos ministeriales
   nombrados por él; el resto publicadores/publicadoras por nombre.
   Emparejamientos: Israel=Israel López, Hilario=Hilario Miranda, Mario=Mario Alarcón,
   Ricardo=Ricardo Martínez, Maynor=Mainor Calero (así en la lista), David=David Zárate
   (el marcado en rojo; también hay David González), Isaías=Isaías Vázquez,
   Jadhiel=Jadiel López, «SALVACIÓN»=Salvador Morales, Rodolfo=Rodolfo Rosales,
   José Ramírez=José Ramirez, Josué López=Josué López. */
const ANCIANOS = ['Israel López','Hilario Miranda','Mario Alarcón','Ricardo Martínez','Raúl Morales','Hipolito Rosales','Mainor Calero','David Zárate','Isaías Vázquez'];
const SIERVOS = ['Jadiel López','Salvador Morales','Rodolfo Rosales','José Ramirez','Josué López'];
const FEMALE_FIRST = new Set(['vanesa','maribel','carla','rocio','debora','gabriela','teresa','alejandra','mariana','araceli','silvia','andrea','gloria','jockebed','noemi','sara','mireya','clementina','hortencia','miriam','maritza','arleth','aurora','silvina','marta','edith','diana','veronica','elizabeth','fabiola','michel','roxana','luciana','ofelia','jessica','haydee','perla','amayrani','rubi','olivia','mayte','magaly','julia','elvia','ana','carlota','anatolia','ursula','estela','tomasa','herminia','mayra','delia','alberta','fanny','lucila','heidy']);
const MALE_FIRST = new Set(['kevin','carlos','fernando','felix','cristian','miguel','julio','oliver','diego','levi','omar','froilan','juan','josafat','jared','hugo','jose','edwin','saul','ernesto','luis','elias','eliseo','samuel','roberto','octavio','melquiades','ivan','pablo','victor','arturo','ismael','raul','david','josue']);
/* Sin marcar por no ser seguro: Meltem Viveros, Jamin Martínez. */
function sexByName(name) {
  const first = normName(name).split(' ')[0];
  if (FEMALE_FIRST.has(first)) return 'mujer';
  if (MALE_FIRST.has(first)) return 'hombre';
  return '';
}
function applyRoles(st) {
  if (!st || st.rolesV2) return false;
  if (!Array.isArray(st.publishers)) st.publishers = [];
  const anc = new Set(ANCIANOS.map(normName)), sie = new Set(SIERVOS.map(normName));
  st.publishers.forEach((pub) => {
    const key = normName(pub.name);
    if (!pub.sex) pub.sex = sexByName(pub.name);
    if (anc.has(key)) { pub.category = 'Ancianos'; pub.sex = 'hombre'; }
    else if (sie.has(key)) { pub.category = 'Siervos ministeriales'; pub.sex = 'hombre'; }
    else if (!pub.category || pub.category === 'Publicadores' || pub.category === 'Hermanas') {
      pub.category = pub.sex === 'mujer' ? 'Publicadoras' : 'Publicadores';
    }
  });
  const extras = (st.categories || []).filter((c) => !DEFAULT_CATEGORIES.includes(c) &&
    !((c === 'Hermanas' || c === 'Jóvenes') && !st.publishers.some((x) => x.category === c)));
  st.categories = DEFAULT_CATEGORIES.concat(extras);
  st.rolesV2 = true;
  return true;
}
function isHipolito(pub) { return !!pub && normName(pub.name) === 'hipolito rosales'; }
function partKind(prog, part) {
  const t = normName(part.title || '');
  if (/perlas/.test(t)) return 'perlas';
  if (/presidente/.test(t)) return 'presidente';
  if (/estudio biblico de la congregacion/.test(t) && /conductor/.test(t)) return 'estudio-conductor';
  if (part.section === 'Nuestra vida cristiana' && Number(part.minutes) === 15) return 'vida15';
  return '';
}
/* Reglas del usuario: siervos no presiden entre semana, ni Perlas, ni conducen
   el Estudio bíblico de la congregación. Hipólito solo Perlas o Vida cristiana 15 min.
   Devuelve el motivo si no puede, o '' si puede. Solo asignación principal. */
function assignmentViolation(pub, prog, part, field) {
  if (!pub || !prog || !part) return '';
  if (field && field !== 'personId' && field !== 'auxPersonId') {
    return isHipolito(pub) ? 'Hipólito solo puede Perlas escondidas o una asignación de 15 minutos de Nuestra vida cristiana' : '';
  }
  const kind = partKind(prog, part);
  if (isHipolito(pub)) {
    return (kind === 'perlas' || kind === 'vida15') ? '' :
      'Hipólito solo puede Perlas escondidas o una asignación de 15 minutos de Nuestra vida cristiana';
  }
  if (pub.category === 'Siervos ministeriales' && prog.template === 'vida' &&
      (kind === 'presidente' || kind === 'perlas' || kind === 'estudio-conductor')) {
    return 'Los siervos ministeriales no pueden ' +
      (kind === 'presidente' ? 'presidir la reunión de entre semana' :
       kind === 'perlas' ? 'hacer Perlas escondidas' : 'conducir el Estudio bíblico de la congregación');
  }
  return '';
}
function programViolations(prog) {
  const out = [];
  (prog.parts || []).forEach((part) => {
    [['personId'],['assistantId'],['auxPersonId'],['auxAssistantId']].forEach(([f]) => {
      const pub = state.publishers.find((x) => x.id === part[f]);
      const why = pub && assignmentViolation(pub, prog, part, f);
      if (why) out.push({ name: pub.name, title: part.title, why });
    });
  });
  return out;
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
  return { id: uid(), section, title, minutes: minutes || 0, category: category || 'Todos', personId: '', assistantId: '', auxPersonId: '', auxAssistantId: '', note: '' };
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
  return { id: uid(), title: title || 'Programa de la semana', date: weekStart || '', weekStart: weekStart || '', template, congregation: 'Pueblo Nuevo', reading: '', startTime: '', parts: templateParts(template), tasks: defaultTasks(template), cleaning: defaultCleaning() };
}

/* Responsabilidades: listas propias, editables y asignables. semana: 0=mensual, 1-4. */
const ROLE_INFO = {
  coordinador: { name: 'Coordinador del cuerpo de ancianos', hint: 'Programa y asignaciones: presidentes del discurso público, lectores de La Atalaya, rotación e historial. Supervisa acomodadores, discursos públicos, audio y video y anuncios.' },
  secretario: { name: 'Secretario', hint: 'Participantes y respaldo: registro de publicadores, copia de seguridad, archivos, informes de servicio, tarjetas de publicador e informe mensual.' },
  servicio: { name: 'Superintendente de servicio', hint: 'Tareas, limpieza y grupos: reuniones para el servicio del campo, grupos de predicación, territorios y publicaciones.' }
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
  if (!st.viewMode) st.viewMode = 'entre';
  if (!st.homeWeekStart) st.homeWeekStart = '';
  if (!st.showWeeks) st.showWeeks = { w1: true, w2: false };
  if (!st.viewOpts) st.viewOpts = { aux: true, main: true, desc: true, times: true, fmt: '12', start: '19:30' };
  (st.programs || []).forEach((pr) => {
    if (!Array.isArray(pr.tasks)) pr.tasks = defaultTasks(pr.template);
    if (!Array.isArray(pr.cleaning)) pr.cleaning = defaultCleaning();
    if (pr.reading === undefined) pr.reading = '';
    if (pr.startTime === undefined) pr.startTime = '';
    if (pr.guideLoadedFor === undefined) pr.guideLoadedFor = '';
    (pr.parts || []).forEach((x) => { if (x.auxPersonId === undefined) x.auxPersonId = ''; if (x.auxAssistantId === undefined) x.auxAssistantId = ''; if (x.note === undefined) x.note = ''; });
  });
  return st;
}

let state = load();
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.programs) && s.programs.length) {
        ensureSeedMembers(s);
        applyRoles(s);
        ensureState(s);
        try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
        return s;
      }
    }
  } catch (e) { /* datos dañados: empezar de nuevo */ }
  const prog = newProgram();
  const fresh = ensureState({ programs: [prog], publishers: [], categories: DEFAULT_CATEGORIES.slice(), currentProgramId: prog.id, style: 'clasico' });
  ensureSeedMembers(fresh);
  applyRoles(fresh);
  return fresh;
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function program() { return state.programs.find((p) => p.id === state.currentProgramId) || state.programs[0]; }
function publisherName(id) { const p = state.publishers.find((x) => x.id === id); return p ? p.name : ''; }

function repeatedIds(prog) {
  const count = {};
  prog.parts.forEach((part) => {
    [part.personId, part.assistantId, part.auxPersonId, part.auxAssistantId].forEach((id) => { if (id) count[id] = (count[id] || 0) + 1; });
  });
  (prog.tasks || []).concat(prog.cleaning || []).forEach((t) => { if (t.personId) count[t.personId] = (count[t.personId] || 0) + 1; });
  return new Set(Object.keys(count).filter((id) => count[id] > 1));
}

/* ---------- Render: programa ---------- */
const $ = (id) => document.getElementById(id);

function renderProgramSelect() {
  $('programSelect').innerHTML = state.programs
    .map((p) => '<option value="' + p.id + '"' + (p.id === state.currentProgramId ? ' selected' : '') + '>' + esc(p.title || 'Sin título') + '</option>')
    .join('');
}

function personOptions(selected, category, prog, part, field) {
  const groups = ['Ancianos', 'Siervos ministeriales', 'Publicadores', 'Publicadoras'];
  const pool = state.publishers.filter((p) => !category || category === 'Todos' || p.category === category);
  const opt = (p) => {
    const why = (prog && part) ? assignmentViolation(p, prog, part, field || 'personId') : '';
    const dis = why && p.id !== selected;
    return '<option value="' + p.id + '"' + (p.id === selected ? ' selected' : '') + (dis ? ' disabled' : '') + '>' +
      esc(p.name) + (p.group ? ' · Grupo ' + esc(p.group) : '') + (why ? ' — no puede esta parte' : '') + '</option>';
  };
  let html = '<option value="">— Sin asignar —</option>';
  const used = new Set();
  groups.forEach((g) => {
    const list = pool.filter((p) => p.category === g).slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (!list.length) return;
    list.forEach((p) => used.add(p.id));
    html += '<optgroup label="' + esc(g) + '">' + list.map(opt).join('') + '</optgroup>';
  });
  const rest = pool.filter((p) => !used.has(p.id)).slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));
  if (rest.length) html += '<optgroup label="Otros">' + rest.map(opt).join('') + '</optgroup>';
  if (selected && !pool.some((p) => p.id === selected)) {
    html += '<option value="' + selected + '" selected>' + esc(publisherName(selected)) + '</option>';
  }
  return html;
}

function renderParts() {
  const prog = program();
  const repeated = repeatedIds(prog);
  $('partsList').innerHTML = prog.parts.map((part, i) => {
    const isRep = repeated.has(part.personId) || repeated.has(part.assistantId);
    const viol = ['personId','assistantId','auxPersonId','auxAssistantId'].some((f) => {
      const pub = state.publishers.find((x) => x.id === part[f]);
      return pub && assignmentViolation(pub, prog, part, f);
    });
    const catOptions = ['Todos'].concat(state.categories)
      .map((c) => '<option' + (c === part.category ? ' selected' : '') + '>' + esc(c) + '</option>').join('');
    const secOptions = SECTIONS.map((s) => '<option' + (s === part.section ? ' selected' : '') + '>' + esc(s) + '</option>').join('');
    return '<div class="part' + ((isRep || viol) ? ' repeated' : '') + '" data-id="' + part.id + '">' +
      '<div class="part-top">' +
        '<select class="section" data-field="section" aria-label="Sección">' + secOptions + '</select>' +
        '<input class="title" data-field="title" type="text" value="' + esc(part.title) + '" placeholder="Título de la parte" aria-label="Título">' +
        (isRep ? '<span class="badge">Repetido</span>' : '') +
        (viol ? '<span class="badge">No puede esta parte</span>' : '') +
      '</div>' +
      '<div class="part-grid">' +
        '<input data-field="minutes" type="number" min="0" value="' + esc(part.minutes) + '" aria-label="Minutos" title="Minutos">' +
        '<select data-field="category" aria-label="Categoría">' + catOptions + '</select>' +
        '<select data-field="personId" aria-label="Asignado">' + personOptions(part.personId, part.category, prog, part, 'personId') + '</select>' +
        '<select data-field="assistantId" aria-label="Ayudante">' + personOptions(part.assistantId, 'Todos', prog, part, 'assistantId') + '</select>' +
      '</div>' +
      (isSalaPart(part) ? '<div class="part-grid" style="margin-top:8px"><span class="hint">Sala Auxiliar</span>' +
        '<select data-field="auxPersonId" aria-label="Sala Auxiliar, participante">' + personOptions(part.auxPersonId, part.category, prog, part, 'auxPersonId') + '</select>' +
        '<select data-field="auxAssistantId" aria-label="Sala Auxiliar, ayudante">' + personOptions(part.auxAssistantId, 'Todos', prog, part, 'auxAssistantId') + '</select>' +
        '<input data-field="note" type="text" value="' + esc(part.note || '') + '" placeholder="Nota / descripción" aria-label="Nota"></div>' : '') +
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
  const viols = programViolations(prog);
  let html = names.length
    ? '⚠ Repetido en este programa: <strong>' + names.map(esc).join(', ') + '</strong>. Revisa las partes marcadas en rojo.'
    : '';
  if (viols.length) html += (html ? '<br>' : '') + '⛔ No puede: ' +
    viols.map((v) => '<strong>' + esc(v.name) + '</strong> en «' + esc(v.title) + '» (' + esc(v.why) + ')').join('; ') + '.';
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
  const catFilterEl = $('pubCatFilter');
  const catFilter = catFilterEl ? catFilterEl.value : '';
  const groupOptions = (selected) => '<option value="">Sin grupo</option>' + [1, 2, 3, 4, 5, 6, 7]
    .map((g) => '<option value="' + g + '"' + (Number(selected) === g ? ' selected' : '') + '>Grupo ' + g + '</option>').join('');
  const visible = state.publishers
    .filter((p) => !filter || Number(p.group) === Number(filter))
    .filter((p) => !catFilter || p.category === catFilter)
    .slice()
    .sort((a, b) => ((Number(a.group) || 99) - (Number(b.group) || 99)) || a.name.localeCompare(b.name, 'es'));
  $('publisherList').innerHTML = visible.length
    ? visible.map((p) =>
        '<div class="pub-row"><div class="pub-main">' +
          '<div class="pub-name' + (p.marked ? ' marked' : '') + '">' + esc(p.name) + '</div>' +
          '<div class="pub-cat">' + esc(p.category) + (p.sex ? ' · ' + (p.sex === 'mujer' ? 'Mujer' : 'Hombre') : ' · Sin marcar hombre/mujer') + (p.group ? ' · Grupo de predicación ' + esc(p.group) : '') + '</div>' +
          '<div class="pub-controls">' +
            '<select data-pub-cat="' + p.id + '" aria-label="Categoría de ' + esc(p.name) + '">' +
              state.categories.map((c) => '<option' + (c === p.category ? ' selected' : '') + '>' + esc(c) + '</option>').join('') +
            '</select>' +
            '<select data-pub-sex="' + p.id + '" aria-label="Hombre o mujer, ' + esc(p.name) + '">' +
              '<option value=""' + (!p.sex ? ' selected' : '') + '>Sin marcar</option>' +
              '<option value="hombre"' + (p.sex === 'hombre' ? ' selected' : '') + '>Hombre</option>' +
              '<option value="mujer"' + (p.sex === 'mujer' ? ' selected' : '') + '>Mujer</option></select>' +
            '<select data-pub-group="' + p.id + '" aria-label="Grupo de predicación de ' + esc(p.name) + '">' + groupOptions(p.group) + '</select>' +
          '</div></div>' +
        '<button class="icon-btn" type="button" data-del-pub="' + p.id + '">Borrar</button></div>').join('')
    : '<p class="empty">' + (state.publishers.length ? 'Nadie en ese grupo todavía.' : 'Todavía no hay publicadores. Agrega el primero arriba.') + '</p>';
  const countEl = $('pubCount');
  if (countEl) {
    const byCat = DEFAULT_CATEGORIES.map((c) => c + ': ' + state.publishers.filter((x) => x.category === c).length).join(' · ');
    countEl.textContent = state.publishers.length + ' en total · ' + byCat +
      ((filter || catFilter) ? ' · se ven ' + visible.length : '');
  }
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
    const pubV = state.publishers.find((x) => x.id === part.personId);
  const violV = pubV && assignmentViolation(pubV, prog, part, 'personId');
  let h = '<span' + ((repeated.has(part.personId) || violV) ? ' class="rep"' : '') + '>' + esc(publisherName(part.personId)) + (violV ? ' ⛔' : '') + '</span>';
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
async function createMonth() {
  let created = 0;
  const progs = [];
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
    progs.push(prog);
  });
  save(); renderAll();
  let guideMsg = '';
  if (state.monthTemplate !== 'tecnicas') {
    const results = await Promise.all(progs.map((p) => loadGuideForProgram(p)));
    const loaded = results.filter((r) => r && (r.loaded || r.already)).length;
    guideMsg = loaded === 4
      ? ' Las 4 semanas se cargaron desde la Guía de actividades oficial.'
      : ' Se cargaron ' + loaded + ' de 4 semanas desde la guía; las demás puedes llenarlas a mano o reintentar con «Cargar desde la guía».';
    renderAll();
  }
  alert((created ? 'Se crearon ' + created + ' semana(s). Ya tienes las 4 semanas de la página.' : 'Las 4 semanas ya existían; no se duplicó nada.') + guideMsg);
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
  prog.parts.forEach((p) => { [p.personId, p.assistantId, p.auxPersonId, p.auxAssistantId].forEach((id) => { if (id) usedInProgram.add(id); }); });
  const totalUse = {};
  state.programs.forEach((pr) => pr.parts.forEach((p) => {
    if (p.personId) totalUse[p.personId] = (totalUse[p.personId] || 0) + 1;
    if (p.assistantId) totalUse[p.assistantId] = (totalUse[p.assistantId] || 0) + 1;
  }));
  let filled = 0;
  prog.parts.forEach((part) => {
    if (part.personId) return;
    const pool = state.publishers.filter((p) =>
      (part.category === 'Todos' || p.category === part.category) &&
      !assignmentViolation(p, prog, part, 'personId'));
    if (!pool.length) return;
    const kind = partKind(prog, part);
    const rank = (p) => {
      if (kind === 'perlas' || kind === 'vida15' || kind === 'presidente' || kind === 'estudio-conductor')
        return p.category === 'Ancianos' ? 0 : 1;
      return 0;
    };
    const sorted = pool.slice().sort((a, b) => {
      const ra = usedInProgram.has(a.id) ? 1 : 0, rb = usedInProgram.has(b.id) ? 1 : 0;
      if (ra !== rb) return ra - rb;
      if (rank(a) !== rank(b)) return rank(a) - rank(b);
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
function downloadPNG(progArg) {
  const prog = progArg || program();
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
  a.download = 'programa-' + String(prog.title || prog.template || 'semana').toLowerCase().replace(/[^a-z0-9áéíóúñ]+/gi, '-') + '.png';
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
    if (tab.dataset.tab === 'vida' || tab.dataset.tab === 'finde') {
      const mode = tab.dataset.tab === 'finde' ? 'finde' : 'entre';
      if (state.viewMode !== mode || program().template !== modeTemplate()) setMode(mode);
    }
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === tab));
    const panelId = (tab.dataset.tab === 'vida' || tab.dataset.tab === 'finde') ? 'tab-programa' : 'tab-' + tab.dataset.tab;
    document.querySelectorAll('.panel').forEach((p) => p.classList.toggle('active', p.id === panelId));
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
  copy.parts.forEach((part) => { part.id = uid(); }); (copy.tasks || []).concat(copy.cleaning || []).forEach((t) => { t.id = uid(); });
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
  program().parts.forEach((p) => { p.personId = ''; p.assistantId = ''; p.auxPersonId = ''; p.auxAssistantId = ''; });
  save(); renderParts(); renderPreview();
});

$('partsList').addEventListener('input', (e) => {
  const wrap = e.target.closest('.part'); if (!wrap) return;
  const part = program().parts.find((p) => p.id === wrap.dataset.id); if (!part) return;
  const field = e.target.dataset.field;
  if (['personId','assistantId','auxPersonId','auxAssistantId'].includes(field) && e.target.value) {
    const pub = state.publishers.find((x) => x.id === e.target.value);
    const why = pub && assignmentViolation(pub, program(), part, field);
    if (why) { alert('⛔ ' + pub.name + ': ' + why + '. No se asignó.'); renderParts(); return; }
  }
  part[field] = field === 'minutes' ? Number(e.target.value) || 0 : e.target.value;
  save();
  if (field === 'category' || field === 'personId' || field === 'assistantId' || field === 'auxPersonId' || field === 'auxAssistantId' || field === 'section') renderParts();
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
  state.publishers.push({ id: uid(), name, category: $('pubCategory').value, sex: $('pubSex') ? $('pubSex').value : sexByName(name), group: $('pubGroup').value ? Number($('pubGroup').value) : '', marked: false });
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
    if (part.auxPersonId === btn.dataset.delPub) part.auxPersonId = '';
    if (part.auxAssistantId === btn.dataset.delPub) part.auxAssistantId = '';
  }));
  state.programs.forEach((pr) => (pr.tasks || []).concat(pr.cleaning || []).forEach((t) => { if (t.personId === btn.dataset.delPub) t.personId = ''; }));
  Object.values(state.responsibilities).forEach((list) => list.forEach((t) => { if (t.personId === btn.dataset.delPub) t.personId = ''; }));
  save(); renderPublishers(); renderParts(); renderPreview();
});
$('publisherList').addEventListener('change', (e) => {
  const catSel = e.target.closest('[data-pub-cat]');
  const groupSel = e.target.closest('[data-pub-group]');
  const sexSel = e.target.closest('[data-pub-sex]');
  const id = catSel ? catSel.dataset.pubCat : (groupSel ? groupSel.dataset.pubGroup : (sexSel ? sexSel.dataset.pubSex : ''));
  const pub = state.publishers.find((x) => x.id === id);
  if (!pub) return;
  if (catSel) pub.category = catSel.value;
  if (groupSel) pub.group = groupSel.value ? Number(groupSel.value) : '';
  if (sexSel) pub.sex = sexSel.value;
  save(); renderPublishers(); renderParts();
});
$('pubGroupFilter').addEventListener('change', renderPublishers);
if ($('pubCatFilter')) $('pubCatFilter').addEventListener('change', renderPublishers);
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
      currentRole: datos.currentRole || 'coordinador', viewMode: datos.viewMode, showWeeks: datos.showWeeks, viewOpts: datos.viewOpts, homeWeekStart: datos.homeWeekStart || ''
    });
    if (datos[SEED_FLAG]) state[SEED_FLAG] = true;
    if (datos.rolesV2) state.rolesV2 = true;
    ensureSeedMembers(state);
    applyRoles(state);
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
  state.currentProgramId = btn.dataset.editProgram;
  const pr = program();
  state.viewMode = pr.template === 'finde' ? 'finde' : 'entre';
  save(); renderAll();
  document.querySelector('[data-tab="' + (pr.template === 'finde' ? 'finde' : 'vida') + '"]').click();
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
  document.body.classList.remove('print-month', 'print-role', 'print-sheet', 'print-slips');
  if (mode) document.body.classList.add(mode);
  window.print();
  setTimeout(() => document.body.classList.remove('print-month', 'print-role', 'print-sheet', 'print-slips'), 500);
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

/* ===== Modelo hoja imprimible: entre semana / fin de semana ===== */
function defaultTasks(template) {
  const t = (title) => ({ id: uid(), title, personId: '', group: '' });
  const base = ['Audio', 'Plataforma', 'Zoom / Telegram', 'Acomodador', 'Hospitalidad', 'Vídeo', 'Auditorio', 'Llaves', 'Micrófonos', 'Puerta'];
  return base.map(t);
}
function defaultCleaning() {
  return ['Limpieza ligera', 'Limpieza mensual', 'Limpieza a fondo', 'Limpieza mayor']
    .map((title) => ({ id: uid(), title, personId: '', group: '' }));
}
function isSalaPart(part) {
  return part.section === 'Seamos mejores maestros' || /lectura de la biblia/i.test(part.title || '');
}
function modeTemplate() { return state.viewMode === 'finde' ? 'finde' : 'vida'; }
function sortedPrograms(template) {
  return state.programs.filter((p) => p.template === template)
    .slice().sort((a, b) => String(a.weekStart || a.date || '').localeCompare(String(b.weekStart || b.date || '')) || String(a.title).localeCompare(String(b.title)));
}
function fmtTime(mins) {
  mins = ((mins % 1440) + 1440) % 1440;
  const h = Math.floor(mins / 60), m = String(mins % 60).padStart(2, '0');
  if (state.viewOpts.fmt === '24') return String(h).padStart(2, '0') + ':' + m;
  const ap = h < 12 ? 'a. m.' : 'p. m.';
  return (h % 12 || 12) + ':' + m + ' ' + ap;
}
function startMins(prog) {
  const v = prog.startTime || state.viewOpts.start || '19:30';
  const m = /^(\d{1,2}):(\d{2})/.exec(v);
  return m ? Number(m[1]) * 60 + Number(m[2]) : 19 * 60 + 30;
}
function nameHTML(prog, id, repeated, part, field) {
  if (!id) return '<span class="unassigned">Sin asignar</span>';
  const pub = state.publishers.find((x) => x.id === id);
  const viol = prog && part && pub && assignmentViolation(pub, prog, part, field || 'personId');
  return '<span' + ((repeated.has(id) || viol) ? ' class="rep"' : '') + '>' + esc(publisherName(id)) + (viol ? ' ⛔' : '') + '</span>';
}
function pairHTML(prog, pid, aid, repeated, part, field) {
  let h = nameHTML(prog, pid, repeated, part, field || 'personId');
  if (aid) h += ' <span class="asst">con ' + nameHTML(prog, aid, repeated, part, field === 'auxPersonId' ? 'auxAssistantId' : 'assistantId') + '</span>';
  return h;
}
function taskWhoHTML(t, repeated) {
  if (t.group) return 'Grupo ' + esc(t.group);
  return nameHTML(null, t.personId, repeated);
}
function sheetHTML(prog) {
  const repeated = repeatedIds(prog);
  const opts = state.viewOpts;
  let clock = startMins(prog);
  const d = parseDate(prog.weekStart || prog.date);
  const monthName = d ? d.toLocaleDateString('es', { month: 'long', year: 'numeric' }) : '';
  const weekStrip = prog.template === 'finde'
    ? (prog.date ? 'Domingo ' + parseDate(prog.date).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) : (prog.title || 'Fin de semana'))
    : ((d ? weekRangeLabel(mondayOf(d)) : (prog.title || 'Semana')) + (prog.reading ? ' · ' + prog.reading : ''));
  let body = '';
  orderedSections(prog).forEach((sec) => {
    const parts = prog.parts.filter((x) => x.section === sec);
    if (!parts.length) return;
    if (sec !== 'Apertura' && sec !== 'Cierre') {
      body += '<div class="sec-bar ' + (SECTION_BAR[sec] || 'bar-tesoros') + '">' + esc(sec) + '</div>';
    }
    const salaHead = parts.some(isSalaPart) && (opts.aux || opts.main);
    if (salaHead) {
      body += '<div class="sala-head"><span></span>' +
        (opts.aux ? '<span>Sala Auxiliar</span>' : '') +
        (opts.main ? '<span>Sala Principal</span>' : '') + '</div>';
    }
    parts.forEach((part) => {
      const time = opts.times && part.minutes ? '<span class="clock">[' + fmtTime(clock) + ']</span> ' : '';
      if (part.minutes) clock += Number(part.minutes) || 0;
      const desc = opts.desc && part.note ? '<div class="desc">' + esc(part.note) + '</div>' : '';
      const title = '<span class="t">' + time + esc(part.title) +
        (part.minutes ? ' <span class="mins">(' + esc(part.minutes) + ' min.)</span>' : '') + desc + '</span>';
      if (isSalaPart(part) && (opts.aux || opts.main)) {
        body += '<div class="line sala">' + title +
          (opts.aux ? '<span class="who">' + pairHTML(prog, part.auxPersonId, part.auxAssistantId, repeated, part, 'auxPersonId') + '</span>' : '') +
          (opts.main ? '<span class="who">' + pairHTML(prog, part.personId, part.assistantId, repeated, part, 'personId') + '</span>' : '') + '</div>';
      } else {
        body += '<div class="line">' + title + '<span class="who">' + pairHTML(prog, part.personId, part.assistantId, repeated) + '</span></div>';
      }
    });
  });
  const listBlock = (title, list) => !list || !list.length ? '' :
    '<div class="sec-bar bar-tareas">' + title + '</div><div class="task-grid">' +
    list.map((t) => '<div class="line"><span class="t">' + esc(t.title) + '</span><span class="who">' + taskWhoHTML(t, repeated) + '</span></div>').join('') + '</div>';
  body += listBlock('Tareas', prog.tasks);
  body += listBlock('Limpieza', prog.cleaning);
  const head = '<div class="sheet-top"><span class="sheet-month">' + esc(monthName) + '</span>' +
    '<span class="sheet-cong">' + esc(prog.congregation || 'Pueblo Nuevo') + '</span></div>' +
    '<h2>' + esc(prog.template === 'finde' ? 'Fin de Semana' : 'Vida y Ministerio') + '</h2>' +
    '<div class="week-strip">' + esc(weekStrip) + (opts.times ? ' · Inicio ' + fmtTime(startMins(prog)) : '') + '</div>';
  if (state.style === 'ilustrado') return '<div class="sheet ilustrado"><div class="head">' + head + '</div><div class="body">' + body + '</div></div>';
  return '<div class="sheet ' + state.style + '">' + head + body + '</div>';
}
function visibleSheetPrograms() {
  const list = sortedPrograms(modeTemplate());
  const cur = list.find((p) => p.id === state.currentProgramId) || list[0] || program();
  const idx = list.indexOf(cur);
  const out = [];
  if (state.showWeeks.w1 && cur) out.push(cur);
  if (state.showWeeks.w2) { const next = list[idx + 1]; if (next) out.push(next); }
  return out.length ? out : [cur];
}
function renderMainSheet() {
  const el = $('mainSheet'); if (!el) return;
  if ($('segEntre')) $('segEntre').classList.toggle('active', state.viewMode !== 'finde');
  if ($('segFinde')) $('segFinde').classList.toggle('active', state.viewMode === 'finde');
  if ($('pageTitle')) $('pageTitle').textContent =
    state.viewMode === 'finde' ? 'Reunión fin de semana' : 'Reunión entre semana — Vida y Ministerio';
  $('showWeek1').checked = !!state.showWeeks.w1;
  $('showWeek2').checked = !!state.showWeeks.w2;
  const progs = visibleSheetPrograms();
  el.innerHTML = progs.map(sheetHTML).join('') +
    (state.showWeeks.w2 && progs.length < 2 ? '<p class="hint no-print">No hay una segunda semana creada de este tipo. Crea la siguiente con «Nuevo con plantilla» o en Mes · 4 semanas.</p>' : '');
}
function renderTaskEditors() {
  const prog = program();
  const row = (t, kind) => '<div class="task-row" data-kind="' + kind + '" data-id="' + t.id + '">' +
    '<input data-tfield="title" type="text" value="' + esc(t.title) + '" aria-label="Tarea">' +
    '<select data-tfield="personId" aria-label="Asignado">' + personOptions(t.personId, 'Todos') + '</select>' +
    '<select data-tfield="group" aria-label="Grupo">' + '<option value="">Persona</option>' +
      [1,2,3,4,5,6,7].map((g) => '<option value="' + g + '"' + (Number(t.group) === g ? ' selected' : '') + '>Grupo ' + g + '</option>').join('') + '</select>' +
    '<button class="icon-btn" type="button" data-del-taskrow="' + t.id + '">Borrar</button></div>';
  if ($('tasksList')) $('tasksList').innerHTML = (prog.tasks || []).map((t) => row(t, 'tasks')).join('') || '<p class="empty">Sin tareas.</p>';
  if ($('cleanList')) $('cleanList').innerHTML = (prog.cleaning || []).map((t) => row(t, 'cleaning')).join('') || '<p class="empty">Sin limpieza.</p>';
}
function renderViewOpts() {
  const o = state.viewOpts;
  if (!$('optAux')) return;
  $('optAux').checked = !!o.aux; $('optMain').checked = !!o.main;
  $('optDesc').checked = !!o.desc; $('optTimes').checked = !!o.times;
  $('optTimeFmt').value = o.fmt || '12'; $('optStart').value = o.start || '19:30';
  const prog = program();
  $('programReading').value = prog.reading || '';
  $('programStart').value = prog.startTime || '';
}
function historyEntries() {
  const out = [];
  state.programs.slice().sort((a, b) => String(a.weekStart || a.date || '').localeCompare(String(b.weekStart || b.date || ''))).forEach((prog) => {
    const when = prog.title || prog.weekStart || prog.date || '';
    prog.parts.forEach((part) => {
      [['personId', 'Sala Principal'], ['assistantId', 'Ayudante'], ['auxPersonId', 'Sala Auxiliar'], ['auxAssistantId', 'Ayudante sala auxiliar']].forEach(([f, sala]) => {
        if (part[f]) out.push({ name: publisherName(part[f]), what: part.title, sala, when, type: TEMPLATES[prog.template] || '' });
      });
    });
    (prog.tasks || []).forEach((t) => { if (t.personId) out.push({ name: publisherName(t.personId), what: 'Tarea: ' + t.title, sala: '', when, type: TEMPLATES[prog.template] || '' }); if (t.group) out.push({ name: 'Grupo ' + t.group, what: 'Tarea: ' + t.title, sala: '', when, type: TEMPLATES[prog.template] || '' }); });
    (prog.cleaning || []).forEach((t) => { if (t.personId) out.push({ name: publisherName(t.personId), what: t.title, sala: '', when, type: TEMPLATES[prog.template] || '' }); if (t.group) out.push({ name: 'Grupo ' + t.group, what: t.title, sala: '', when, type: TEMPLATES[prog.template] || '' }); });
  });
  return out;
}
function renderHistory() {
  const el = $('historyList'); if (!el) return;
  const q = ($('historySearch').value || '').toLowerCase();
  const list = historyEntries().filter((e) => !q || (e.name + ' ' + e.what + ' ' + e.when).toLowerCase().includes(q));
  el.innerHTML = list.length ? list.slice().reverse().map((e) =>
    '<div class="line hist-line"><span class="t"><strong>' + esc(e.name) + '</strong> — ' + esc(e.what) +
    (e.sala ? ' · ' + esc(e.sala) : '') + '</span><span class="who">' + esc(e.when) + '</span></div>').join('')
    : '<p class="empty">Todavía no hay asignaciones en el historial.</p>';
}
function renderSlips() {
  const prog = program();
  const slips = [];
  prog.parts.forEach((part) => {
    if (part.personId) slips.push({ name: publisherName(part.personId), asst: publisherName(part.assistantId), what: part.title, sala: isSalaPart(part) ? 'Sala Principal' : '', note: part.note || '' });
    if (part.auxPersonId) slips.push({ name: publisherName(part.auxPersonId), asst: publisherName(part.auxAssistantId), what: part.title, sala: 'Sala Auxiliar', note: part.note || '' });
  });
  (prog.tasks || []).concat(prog.cleaning || []).forEach((t) => {
    if (t.personId) slips.push({ name: publisherName(t.personId), asst: '', what: t.title, sala: '', note: '' });
  });
  const date = weekLabel(prog) || prog.title || '';
  $('slipsArea').innerHTML = '<div class="slips-sheet"><h2 style="text-align:center">Hojas de asignación</h2>' +
    '<p class="hint no-print">Cuatro por página al imprimir. <button class="btn btn-primary" type="button" id="btnPrintSlips">Imprimir hojas</button></p>' +
    '<div class="slips-grid">' + (slips.length ? slips.map((s) =>
      '<div class="slip"><div class="slip-head">Asignación · ' + esc(prog.congregation || 'Pueblo Nuevo') + '</div>' +
      '<p><strong>Nombre:</strong> ' + esc(s.name) + '</p>' +
      (s.asst ? '<p><strong>Ayudante:</strong> ' + esc(s.asst) + '</p>' : '') +
      '<p><strong>Fecha:</strong> ' + esc(date) + '</p>' +
      '<p><strong>Asignación:</strong> ' + esc(s.what) + '</p>' +
      (s.sala ? '<p><strong>Sala:</strong> ' + esc(s.sala) + '</p>' : '') +
      (s.note ? '<p><strong>Nota:</strong> ' + esc(s.note) + '</p>' : '') + '</div>').join('')
      : '<p class="empty">Asigna personas primero y aquí saldrán sus hojas.</p>') + '</div></div>';
  const b = $('btnPrintSlips');
  if (b) b.addEventListener('click', () => printMode('print-slips'));
  $('slipsArea').scrollIntoView({ behavior: 'smooth' });
}
function rotateTasks() {
  const list = sortedPrograms(modeTemplate());
  const withTasks = list.filter((p) => (p.tasks || []).length || (p.cleaning || []).length);
  if (withTasks.length < 2) { alert('Para rotar necesitas al menos 2 semanas creadas de este tipo. Créalas en Mes · 4 semanas.'); return; }
  if (!confirm('Se rotan las personas y grupos de Tareas y Limpieza entre las ' + withTasks.length + ' semanas de este tipo (cada semana recibe los de la anterior). ¿Continuar?')) return;
  const snap = withTasks.map((p) => JSON.parse(JSON.stringify({ tasks: p.tasks || [], cleaning: p.cleaning || [] })));
  withTasks.forEach((p, i) => {
    const src = snap[(i + snap.length - 1) % snap.length];
    const apply = (dst, srcList) => (dst || []).forEach((t, j) => {
      const s = srcList.find((x) => x.title === t.title) || srcList[j];
      if (s) { t.personId = s.personId || ''; t.group = s.group || ''; }
    });
    apply(p.tasks, src.tasks); apply(p.cleaning, src.cleaning);
  });
  save(); renderAll();
  alert('Tareas y limpieza rotadas entre semanas.');
}
function setMode(mode) {
  state.viewMode = mode;
  const tpl = modeTemplate();
  const list = sortedPrograms(tpl);
  if (list.length && !list.some((p) => p.id === state.currentProgramId)) state.currentProgramId = list[0].id;
  if (!list.length) {
    const p = newProgram(mode === 'finde' ? 'Fin de semana' : 'Programa de la semana', tpl);
    p.congregation = program().congregation || 'Pueblo Nuevo';
    state.programs.push(p); state.currentProgramId = p.id;
  }
  save(); renderAll();
}
/* Sobrescribe la vista previa: la hoja nueva manda en principal y diseño */
function previewHTML() { return sheetHTML(program()); }
function renderPreview() {
  if ($('preview')) $('preview').innerHTML = previewHTML();
  document.querySelectorAll('#stylePicker button').forEach((b) => b.classList.toggle('active', b.dataset.style === state.style));
  renderWarnings(); renderMainSheet();
}
function homeWeek() {
  return parseDate(state.homeWeekStart) || mondayOf(parseDate(program().weekStart || program().date) || new Date());
}
function ensureWeekPrograms(start) {
  const monday = mondayOf(start);
  let vida = programForWeek(monday, 'vida');
  if (!vida) {
    vida = newProgram(weekRangeLabel(monday), 'vida', fmtDate(monday));
    vida.date = fmtDate(monday); vida.congregation = program().congregation || 'Pueblo Nuevo';
    state.programs.push(vida);
  }
  let finde = programForWeek(monday, 'finde');
  if (!finde) {
    finde = newProgram(weekRangeLabel(monday), 'finde', fmtDate(monday));
    finde.date = fmtDate(addDays(monday, 6)); finde.congregation = vida.congregation || 'Pueblo Nuevo';
    state.programs.push(finde);
  }
  state.homeWeekStart = fmtDate(monday);
  return { vida, finde, monday };
}
function openMeetingPage(mode) {
  const { vida, finde } = ensureWeekPrograms(homeWeek());
  state.viewMode = mode;
  state.currentProgramId = (mode === 'finde' ? finde : vida).id;
  save(); renderAll();
  document.querySelector('[data-tab="' + (mode === 'finde' ? 'finde' : 'vida') + '"]').click();
  window.scrollTo(0, 0);
  maybeLoadCurrentGuide();
}
function renderHome() {
  const el = $('homeCards'); if (!el) return;
  const monday = homeWeek();
  if ($('homeWeek')) $('homeWeek').value = fmtDate(monday);
  const vida = programForWeek(monday, 'vida');
  const finde = programForWeek(monday, 'finde');
  const summary = (prog) => {
    if (!prog) return 'Semana sin generar todavía. Toca la tarjeta y se crea.';
    const total = prog.parts.length;
    const done = prog.parts.filter((x) => x.personId).length;
    const viols = programViolations(prog).length;
    const guide = prog.guideLoadedFor === fmtDate(monday) ? ' · ✓ guía cargada' : ' · guía sin cargar';
    return done + ' de ' + total + ' partes asignadas' + guide + (viols ? ' · ⛔ ' + viols + ' asignación(es) no permitidas' : '');
  };
  el.innerHTML =
    '<button class="home-card vida" type="button" id="homeVida">' +
      '<span class="home-card-title">Reunión entre semana</span>' +
      '<span class="home-card-sub">Vida y Ministerio · ' + esc(weekRangeLabel(monday)) + '</span>' +
      '<span class="home-card-meta">' + esc(summary(vida)) + '</span>' +
      '<span class="home-card-open">Tocar para abrir su página ›</span></button>' +
    '<button class="home-card finde" type="button" id="homeFinde">' +
      '<span class="home-card-title">Reunión fin de semana</span>' +
      '<span class="home-card-sub">Discurso público y Atalaya · domingo ' +
        esc(addDays(monday, 6).toLocaleDateString('es', { day: 'numeric', month: 'long' })) + '</span>' +
      '<span class="home-card-meta">' + esc(summary(finde)) + '</span>' +
      '<span class="home-card-open">Tocar para abrir su página ›</span></button>';
  $('homeVida').addEventListener('click', () => openMeetingPage('entre'));
  $('homeFinde').addEventListener('click', () => openMeetingPage('finde'));
}
function renderAll() {
  renderProgramFields(); renderPublishers(); renderPreview(); renderMonth(); renderRoles();
  renderTaskEditors(); renderViewOpts(); renderHistory(); renderHome();
}
if ($('btnPrintSheet')) {
  if ($('segEntre')) $('segEntre').addEventListener('click', () => setMode('entre'));
  if ($('segFinde')) $('segFinde').addEventListener('click', () => setMode('finde'));
  $('showWeek1').addEventListener('change', (e) => { state.showWeeks.w1 = e.target.checked; save(); renderMainSheet(); });
  $('showWeek2').addEventListener('change', (e) => { state.showWeeks.w2 = e.target.checked; save(); renderMainSheet(); });
  const goTab = (name) => { const t = document.querySelector('[data-tab="' + name + '"]'); if (t) t.click(); window.scrollTo(0, 0); };
  const openBox = (id, focusId) => { const b = $(id); if (!b) return; b.open = true; b.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (focusId && $(focusId)) setTimeout(() => $(focusId).focus(), 350); };
  const segGo = (mode) => { setMode(mode); document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === (mode === 'finde' ? 'finde' : 'vida'))); maybeLoadCurrentGuide(); };
  if ($('segEntre')) $('segEntre').onclick = () => segGo('entre');
  if ($('segFinde')) $('segFinde').onclick = () => segGo('finde');
  if ($('btnConfig')) $('btnConfig').addEventListener('click', () => openBox('editorBox'));
  if ($('btnView')) $('btnView').addEventListener('click', () => openBox('viewBox'));
  if ($('btnHours')) $('btnHours').addEventListener('click', () => openBox('viewBox', 'optStart'));
  if ($('btnNews')) $('btnNews').addEventListener('click', () => { const b = $('newsBox'); b.hidden = !b.hidden; if (!b.hidden) b.scrollIntoView({ behavior: 'smooth' }); });
  if ($('btnNewsClose')) $('btnNewsClose').addEventListener('click', () => { $('newsBox').hidden = true; });
  if ($('btnRegister')) $('btnRegister').addEventListener('click', () => goTab('publicadores'));
  if ($('btnHistory')) $('btnHistory').addEventListener('click', () => goTab('historial'));
  if ($('btnDesign')) $('btnDesign').addEventListener('click', () => goTab('vista'));
  if ($('btnExport')) $('btnExport').addEventListener('click', () => $('btnBackup').click());
  if ($('btnImport')) $('btnImport').addEventListener('click', () => $('btnRestore').click());
  if ($('btnExit')) $('btnExit').addEventListener('click', () => goTab('inicio'));
  if ($('photoScope')) $('photoScope').addEventListener('change', (e) => {
    const v = e.target.value;
    state.showWeeks = v === 'semana2' ? { w1: false, w2: true } : (v === 'ambas' ? { w1: true, w2: true } : { w1: true, w2: false });
    save(); renderMainSheet();
  });
  $('btnPrintSheet').addEventListener('click', () => printMode('print-sheet'));
  $('btnPngSheet').addEventListener('click', () => {
    const scope = $('photoScope') ? $('photoScope').value : 'actual';
    const list = sortedPrograms(modeTemplate());
    const cur = program(); const idx = list.indexOf(cur);
    if (scope === 'semana2') { if (list[idx + 1]) downloadPNG(list[idx + 1]); else alert('No hay una segunda semana creada de este tipo.'); return; }
    if (scope === 'ambas') { downloadPNG(cur); if (list[idx + 1]) setTimeout(() => downloadPNG(list[idx + 1]), 600); return; }
    downloadPNG(cur);
  });
  $('btnSlips').addEventListener('click', renderSlips);
  $('btnRotate').addEventListener('click', rotateTasks);
  if ($('btnAuto2')) $('btnAuto2').addEventListener('click', autoAssign);
  $('programReading').addEventListener('input', (e) => { program().reading = e.target.value; save(); renderMainSheet(); });
  $('programStart').addEventListener('change', (e) => { program().startTime = e.target.value; save(); renderMainSheet(); });
  $('btnAddTask').addEventListener('click', () => { program().tasks.push({ id: uid(), title: 'Tarea personalizada', personId: '', group: '' }); save(); renderTaskEditors(); renderMainSheet(); });
  $('btnAddClean').addEventListener('click', () => { program().cleaning.push({ id: uid(), title: 'Limpieza', personId: '', group: '' }); save(); renderTaskEditors(); renderMainSheet(); });
  const taskInput = (e) => {
    const wrap = e.target.closest('.task-row'); if (!wrap) return;
    const list = program()[wrap.dataset.kind] || [];
    const t = list.find((x) => x.id === wrap.dataset.id); if (!t) return;
    t[e.target.dataset.tfield] = e.target.value;
    save(); renderMainSheet(); renderWarnings();
  };
  $('tasksList').addEventListener('input', taskInput);
  $('cleanList').addEventListener('input', taskInput);
  const taskClick = (e) => {
    const btn = e.target.closest('[data-del-taskrow]'); if (!btn) return;
    const wrap = e.target.closest('.task-row');
    program()[wrap.dataset.kind] = program()[wrap.dataset.kind].filter((x) => x.id !== btn.dataset.delTaskrow);
    save(); renderTaskEditors(); renderMainSheet();
  };
  $('tasksList').addEventListener('click', taskClick);
  $('cleanList').addEventListener('click', taskClick);
  const opt = (id, key, isCheck) => $(id).addEventListener('change', (e) => {
    state.viewOpts[key] = isCheck ? e.target.checked : e.target.value; save(); renderMainSheet();
  });
  opt('optAux', 'aux', true); opt('optMain', 'main', true); opt('optDesc', 'desc', true);
  opt('optTimes', 'times', true); opt('optTimeFmt', 'fmt'); opt('optStart', 'start');
  $('historySearch').addEventListener('input', renderHistory);
  document.querySelectorAll('.tab').forEach((tab) => tab.addEventListener('click', () => {
    if (tab.dataset.tab === 'historial') renderHistory();
    if (tab.dataset.tab === 'vida' || tab.dataset.tab === 'finde') { renderMainSheet(); maybeLoadCurrentGuide(); }
    if (tab.dataset.tab === 'inicio') renderHome();
  }));
  if ($('btnGenerateWeek')) $('btnGenerateWeek').addEventListener('click', async () => {
    const btn = $('btnGenerateWeek');
    const v = $('homeWeek').value;
    const { vida, finde, monday } = ensureWeekPrograms(v ? parseDate(v) : new Date());
    state.viewMode = 'entre'; state.currentProgramId = vida.id;
    save(); renderAll();
    btn.disabled = true; btn.textContent = 'Cargando guía…';
    setGuideStatus('Cargando la semana desde la Guía de actividades oficial…', 'loading');
    const results = await Promise.all([loadGuideForProgram(vida), loadGuideForProgram(finde)]);
    btn.disabled = false; btn.textContent = 'Generar semana';
    renderAll();
    const loaded = results.filter((r) => r && (r.loaded || r.already)).length;
    if (loaded === 2) {
      alert('Semana generada y cargada desde la guía: ' + guideWeekLabel(fmtDate(monday)) + '. Ya están la reunión entre semana y la de fin de semana; toca una tarjeta para abrir su página y asignar a las personas.');
    } else {
      const why = (results.find((r) => r && r.error) || {}).error || '';
      alert('Semana generada: ya están la reunión entre semana y la de fin de semana. No se pudo cargar la guía' + (why ? ' (' + why + ')' : '') + ' Puedes llenarla a mano o reintentar con «Cargar desde la guía».');
    }
  });
  if ($('homeWeek')) $('homeWeek').addEventListener('change', (e) => {
    if (e.target.value) { state.homeWeekStart = fmtDate(mondayOf(parseDate(e.target.value))); save(); renderHome(); }
  });
  renderAll();
}
/* ===== Carga automática desde la Guía de actividades oficial =====
   Trae de /api/guia las fechas, la lectura, las canciones y los títulos
   de la semana y rellena las partes conservando asignados, tareas y
   limpieza. Solo títulos, referencias y estructura; nada de texto largo. */
const guideCache = {};
const guideLoading = {};
const GUIDE_GENERIC_TITLES = new Set([
  'presidente', 'cancion y oracion', 'palabras de introduccion', 'discurso de tesoros',
  'busquemos perlas escondidas', 'lectura de la biblia', 'primera conversacion', 'revisita',
  'curso biblico', 'cancion', 'parte de vida cristiana',
  'estudio biblico de la congregacion — conductor', 'estudio biblico de la congregacion — lector',
  'palabras de conclusion', 'tema del discurso publico', 'discursante y congregacion',
  'hospitalidad', 'cancion intermedia', 'conductor de la atalaya', 'lector de la atalaya',
  'anuncios', 'cancion y oracion final'
]);
function guideWeekLabel(lunes) {
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(lunes || '');
  if (!m) return 'Programa de la semana';
  const start = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
  const end = new Date(start); end.setUTCDate(end.getUTCDate() + 6);
  if (start.getUTCMonth() === end.getUTCMonth())
    return 'Semana del ' + start.getUTCDate() + ' al ' + end.getUTCDate() + ' de ' + meses[end.getUTCMonth()] + ' de ' + end.getUTCFullYear();
  return 'Semana del ' + start.getUTCDate() + ' de ' + meses[start.getUTCMonth()] + ' al ' +
    end.getUTCDate() + ' de ' + meses[end.getUTCMonth()] + ' de ' + end.getUTCFullYear();
}
function guideDesiredPart(clave, seccion, titulo, minutos, categoria, detalle) {
  return { clave, seccion, titulo, minutos: minutos || 0, categoria: categoria || 'Todos', detalle: detalle || '' };
}
/* Partes que debería tener el programa según la guía, en orden. */
function guideDesiredParts(prog, data) {
  const songTitle = (n, suffix) => n ? 'Canción ' + n + (suffix || '') : 'Canción' + (suffix || '');
  if (prog.template === 'finde') {
    const at = (data.finde && data.finde.atalaya) || {};
    const inter = at.cancionIntermedia || {}, concl = at.cancionConclusion || {};
    return [
      guideDesiredPart('presidente', 'Apertura', 'Presidente', 0, 'Ancianos'),
      guideDesiredPart('finde-apertura', 'Apertura', 'Canción y oración', 5),
      guideDesiredPart('discurso-tema', 'Discurso público', 'Tema del discurso público', 30),
      guideDesiredPart('discursante', 'Discurso público', 'Discursante y congregación', 0),
      guideDesiredPart('hospitalidad', 'Discurso público', 'Hospitalidad', 0),
      guideDesiredPart('finde-intermedia', 'Estudio de La Atalaya', songTitle(inter.numero, ' intermedia'), 5, 'Todos', inter.nombre || ''),
      guideDesiredPart('atalaya-conductor', 'Estudio de La Atalaya', 'Conductor de La Atalaya', 60, 'Ancianos', at.titulo || ''),
      guideDesiredPart('atalaya-lector', 'Estudio de La Atalaya', 'Lector de La Atalaya', 0, 'Todos', at.titulo || ''),
      guideDesiredPart('anuncios', 'Cierre', 'Anuncios', 0, 'Ancianos'),
      guideDesiredPart('finde-cierre', 'Cierre', songTitle(concl.numero, ' y oración final'), 5, 'Todos', concl.nombre || '')
    ];
  }
  const canciones = (data.vida && data.vida.canciones) || {};
  const out = [
    guideDesiredPart('presidente', 'Apertura', 'Presidente', 0, 'Ancianos'),
    guideDesiredPart('apertura', 'Apertura', songTitle(canciones.apertura, ' y oración'), 5)
  ];
  let vidaSongDone = false;
  ((data.vida && data.vida.partes) || []).forEach((p) => {
    if ((p.clave === 'vida' || p.clave === 'estudio') && !vidaSongDone) {
      out.push(guideDesiredPart('vida-cancion', 'Nuestra vida cristiana', songTitle(canciones.intermedia), 5));
      vidaSongDone = true;
    }
    const titulo = (p.numero ? p.numero + '. ' : '') + p.titulo;
    if (p.clave === 'estudio') {
      out.push(guideDesiredPart('estudio-conductor', p.seccion, titulo + ' — conductor', p.minutos, 'Ancianos', p.detalle));
      out.push(guideDesiredPart('estudio-lector', p.seccion, titulo + ' — lector', 0, 'Todos', p.detalle));
    } else if (p.clave === 'conclusion') {
      out.push(guideDesiredPart('conclusion', 'Cierre', p.titulo, p.minutos, 'Ancianos'));
      out.push(guideDesiredPart('cierre', 'Cierre', songTitle(canciones.conclusion, ' y oración'), 5));
    } else {
      const cat = (p.clave === 'tesoros' || p.clave === 'introduccion') ? 'Ancianos' : 'Todos';
      out.push(guideDesiredPart(p.clave, p.seccion, titulo, p.minutos, cat, p.detalle));
    }
  });
  return out;
}
/* Clave de una parte ya guardada, para emparejarla con la de la guía. */
function existingGuideKey(prog, part, counters) {
  const next = (base) => { const i = counters[base] || 0; counters[base] = i + 1; return base + '-' + i; };
  if (part.guideKey === 'maestros' || part.guideKey === 'vida') return next(part.guideKey);
  if (part.guideKey) return part.guideKey;
  if (part.guideCustom) return '';
  const t = normName(part.title || '');
  if (/^presidente/.test(t)) return 'presidente';
  if (prog.template === 'finde') {
    if (/tema del discurso/.test(t)) return 'discurso-tema';
    if (/discursante/.test(t)) return 'discursante';
    if (/hospitalidad/.test(t)) return 'hospitalidad';
    if (/conductor de la atalaya/.test(t)) return 'atalaya-conductor';
    if (/lector de la atalaya/.test(t)) return 'atalaya-lector';
    if (/^anuncios/.test(t)) return 'anuncios';
    if (/intermedia/.test(t)) return 'finde-intermedia';
    if (/final/.test(t)) return 'finde-cierre';
    if (/cancion/.test(t)) return 'finde-apertura';
    return '';
  }
  if (/palabras de introduccion/.test(t)) return 'introduccion';
  if (/palabras de conclusion/.test(t)) return 'conclusion';
  if (/perlas/.test(t)) return 'perlas';
  if (/lectura de la biblia/.test(t)) return 'lectura';
  if (/estudio biblico de la congregacion/.test(t)) return /lector/.test(t) ? 'estudio-lector' : 'estudio-conductor';
  if (part.section === 'Seamos mejores maestros') return next('maestros');
  if (part.section === 'Nuestra vida cristiana' && !/cancion/.test(t)) return next('vida');
  if (part.section === 'Tesoros de la Biblia') return 'tesoros';
  if (/cancion/.test(t)) {
    if (part.section === 'Nuestra vida cristiana') return 'vida-cancion';
    if (part.section === 'Cierre') return 'cierre';
    return 'apertura';
  }
  return '';
}
/* Rellena el programa con los datos de la guía sin perder asignaciones,
   tareas ni limpieza. Las partes propias con asignados se conservan. */
function applyGuideToProgram(prog, data) {
  const semana = data.semana || {};
  const desired = guideDesiredParts(prog, data);
  const counters = { maestros: 0, vida: 0 };
  const desiredCounters = { maestros: 0, vida: 0 };
  const existingByKey = {};
  (prog.parts || []).forEach((p) => {
    const key = existingGuideKey(prog, p, counters);
    if (key && !existingByKey[key]) existingByKey[key] = p;
  });
  const used = new Set();
  const newParts = desired.map((d) => {
    let key = d.clave;
    if (key === 'maestros' || key === 'vida') { key = key + '-' + (desiredCounters[key] || 0); desiredCounters[d.clave]++; }
    const existing = existingByKey[key];
    if (existing && !used.has(existing.id)) {
      used.add(existing.id);
      existing.section = d.seccion;
      existing.title = d.titulo;
      existing.minutes = d.minutos;
      existing.guideKey = d.clave;
      if (!existing.note || existing.note === existing.guideNote) existing.note = d.detalle;
      existing.guideNote = d.detalle;
      return existing;
    }
    const created = part(d.seccion, d.titulo, d.minutos, d.categoria);
    created.guideKey = d.clave;
    created.note = d.detalle;
    created.guideNote = d.detalle;
    return created;
  });
  /* Partes propias que no son de la plantilla: se conservan si tienen
     asignados o un título propio, para no perder trabajo del usuario. */
  (prog.parts || []).forEach((p) => {
    if (used.has(p.id)) return;
    const hasPeople = p.personId || p.assistantId || p.auxPersonId || p.auxAssistantId;
    const generic = GUIDE_GENERIC_TITLES.has(normName(p.title || '')) || /^cancion( \d+)?( y oracion)?( final)?$/.test(normName(p.title || ''));
    if (hasPeople || !generic) { p.guideCustom = true; newParts.push(p); }
  });
  prog.parts = newParts;
  prog.weekStart = semana.lunes || prog.weekStart;
  prog.title = guideWeekLabel(semana.lunes);
  if (prog.template === 'finde') {
    prog.date = semana.domingo || prog.date;
  } else {
    prog.date = semana.lunes || prog.date;
    if (semana.lectura) prog.reading = semana.lectura;
  }
  prog.guideLoadedFor = semana.lunes || '';
  prog.guideRango = semana.rango || '';
  return { parts: newParts.length };
}
function setGuideStatus(message, kind) {
  ['guideStatus', 'homeGuideStatus'].forEach((id) => {
    const el = $(id); if (!el) return;
    el.hidden = !message;
    el.className = 'guide-status no-print ' + (kind || '');
    el.textContent = message || '';
  });
}
function fetchGuide(monday) {
  if (!guideCache[monday]) {
    guideCache[monday] = fetch('api/guia?fecha=' + encodeURIComponent(monday))
      .then((res) => res.json().catch(() => null).then((body) => {
        if (!res.ok || !body || !body.ok) {
          throw new Error((body && body.mensaje) || 'La guía no respondió. Puedes llenar la semana a mano.');
        }
        return body;
      }))
      .catch((err) => {
        delete guideCache[monday];
        if (err && err.message && !/failed to fetch|networkerror|load failed/i.test(err.message)) throw err;
        throw new Error('Sin conexión con la guía oficial. Revisa internet e inténtalo de nuevo, o llena la semana a mano.');
      });
  }
  return guideCache[monday];
}
async function loadGuideForProgram(prog, opts) {
  opts = opts || {};
  if (!prog || prog.template === 'tecnicas') return { skipped: true };
  const monday = prog.weekStart || fmtDate(mondayOf(parseDate(prog.date) || new Date()));
  if (!opts.force && prog.guideLoadedFor === monday) return { already: true, monday };
  const flightKey = prog.id + '|' + monday;
  if (guideLoading[flightKey]) return guideLoading[flightKey];
  const isCurrent = program() && program().id === prog.id;
  if (isCurrent) setGuideStatus('Cargando la semana desde la Guía de actividades oficial…', 'loading');
  guideLoading[flightKey] = (async () => {
    try {
      const data = await fetchGuide(monday);
      applyGuideToProgram(prog, data);
      save(); renderAll();
      const label = guideWeekLabel(data.semana.lunes);
      const extra = prog.template === 'finde'
        ? (data.finde && data.finde.atalaya && data.finde.atalaya.titulo ? ' Atalaya: «' + data.finde.atalaya.titulo + '».' : '')
        : (data.semana.lectura ? ' Lectura: ' + data.semana.lectura + '.' : '');
      setGuideStatus('✓ Guía cargada: ' + label + '.' + extra + ' Solo faltan los asignados.', 'ok');
      return { loaded: true, monday, data };
    } catch (err) {
      setGuideStatus('⚠ No se pudo cargar la guía. ' + (err.message || 'Puedes llenar la semana a mano.'), 'error');
      return { loaded: false, monday, error: err.message || '' };
    } finally {
      delete guideLoading[flightKey];
    }
  })();
  return guideLoading[flightKey];
}
function maybeLoadCurrentGuide() {
  const prog = program();
  if (prog && prog.template !== 'tecnicas') loadGuideForProgram(prog);
}
if ($('btnLoadGuide')) $('btnLoadGuide').addEventListener('click', async () => {
  const btn = $('btnLoadGuide');
  btn.disabled = true; btn.textContent = 'Cargando guía…';
  const result = await loadGuideForProgram(program(), { force: true });
  btn.disabled = false; btn.textContent = '⬇ Cargar desde la guía';
  if (result && result.loaded) alert('Guía cargada: ' + guideWeekLabel(result.monday) + '. Se conservaron los asignados que ya tenías.');
  else if (result && result.skipped) alert('Las tareas técnicas no vienen en la Guía de actividades; se llenan a mano.');
  else alert('No se pudo cargar la guía. ' + ((result && result.error) || 'Puedes llenar la semana a mano.'));
});

function renderProgramSelect() {
  const tpl = program() && program().template === 'tecnicas' ? 'tecnicas' : modeTemplate();
  const list = sortedPrograms(tpl);
  const show = list.length ? list : state.programs;
  $('programSelect').innerHTML = show
    .map((p) => '<option value="' + p.id + '"' + (p.id === state.currentProgramId ? ' selected' : '') + '>' + esc(p.title || 'Sin título') + '</option>')
    .join('');
}
if ($('programSelect')) $('programSelect').addEventListener('change', () => {
  const p = program();
  if (p.template === 'finde') state.viewMode = 'finde';
  if (p.template === 'vida') state.viewMode = 'entre';
  save(); renderAll();
  maybeLoadCurrentGuide();
});
