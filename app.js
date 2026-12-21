'use strict';

const STORE_KEY = 'programaCongregacion_v1';
const SECTIONS = ['Apertura', 'Tesoros de la Biblia', 'Seamos mejores maestros', 'Nuestra vida cristiana', 'Cierre'];
const DEFAULT_CATEGORIES = ['Ancianos', 'Siervos ministeriales', 'Publicadores', 'Hermanas', 'Jóvenes'];

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function defaultParts() {
  const p = (section, title, minutes, category) => ({ id: uid(), section, title, minutes, category: category || 'Todos', personId: '', assistantId: '' });
  return [
    p('Apertura', 'Canción y oración', 5),
    p('Apertura', 'Palabras de introducción', 1, 'Ancianos'),
    p('Tesoros de la Biblia', 'Discurso de Tesoros', 10, 'Ancianos'),
    p('Tesoros de la Biblia', 'Busquemos perlas escondidas', 10),
    p('Tesoros de la Biblia', 'Lectura de la Biblia', 4),
    p('Seamos mejores maestros', 'Primera conversación', 3),
    p('Seamos mejores maestros', 'Revisita', 4),
    p('Seamos mejores maestros', 'Curso bíblico', 5),
    p('Nuestra vida cristiana', 'Canción', 5),
    p('Nuestra vida cristiana', 'Parte de vida cristiana', 15),
    p('Nuestra vida cristiana', 'Estudio bíblico de la congregación', 30),
    p('Cierre', 'Palabras de conclusión', 3, 'Ancianos'),
    p('Cierre', 'Canción y oración', 5)
  ];
}

function newProgram(title) {
  return { id: uid(), title: title || 'Programa de la semana', date: '', congregation: '', parts: defaultParts() };
}

let state = load();
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.programs) && s.programs.length) return s;
    }
  } catch (e) { /* datos dañados: empezar de nuevo */ }
  const prog = newProgram();
  return { programs: [prog], publishers: [], categories: DEFAULT_CATEGORIES.slice(), currentProgramId: prog.id, style: 'clasico' };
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
  html += list.map((p) => '<option value="' + p.id + '"' + (p.id === selected ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('');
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
  renderProgramSelect();
  renderParts();
}

/* ---------- Render: publicadores ---------- */
function renderPublishers() {
  $('pubCategory').innerHTML = state.categories.map((c) => '<option>' + esc(c) + '</option>').join('');
  $('categoryList').innerHTML = state.categories.map((c) =>
    '<span class="chip">' + esc(c) + '<button type="button" data-cat="' + esc(c) + '" aria-label="Borrar categoría">×</button></span>').join('');
  $('publisherList').innerHTML = state.publishers.length
    ? state.publishers.slice().sort((a, b) => a.name.localeCompare(b.name, 'es')).map((p) =>
        '<div class="pub-row"><div><div>' + esc(p.name) + '</div><div class="pub-cat">' + esc(p.category) + '</div></div>' +
        '<button class="icon-btn" type="button" data-del-pub="' + p.id + '">Borrar</button></div>').join('')
    : '<p class="empty">Todavía no hay publicadores. Agrega el primero arriba.</p>';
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
  SECTIONS.forEach((sec) => {
    const parts = prog.parts.filter((p) => p.section === sec);
    if (!parts.length) return;
    body += '<div class="sec"><h3>' + esc(sec) + '</h3>' + parts.map((part) =>
      '<div class="line"><span class="t">' + esc(part.title) + (part.minutes ? ' <span class="mins">(' + esc(part.minutes) + ' min.)</span>' : '') + '</span>' +
      '<span class="who">' + who(part) + '</span></div>').join('') + '</div>';
  });
  const head = (prog.congregation ? '<div class="cong">' + esc(prog.congregation) + '</div>' : '') +
    '<h2>Vida y Ministerio</h2><p class="week">' + esc(prog.title || '') + (weekLabel(prog) ? ' · ' + esc(weekLabel(prog)) : '') + '</p>';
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

function renderAll() { renderProgramFields(); renderPublishers(); renderPreview(); }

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
  SECTIONS.forEach((sec) => {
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
  ctx.font = 'bold 40px Arial'; ctx.fillText('Vida y Ministerio', W / 2, y + 34);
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
  });
});

$('programSelect').addEventListener('change', (e) => { state.currentProgramId = e.target.value; save(); renderProgramFields(); renderPreview(); });
$('programTitle').addEventListener('input', (e) => { program().title = e.target.value; save(); renderProgramSelect(); renderPreview(); });
$('programDate').addEventListener('change', (e) => { program().date = e.target.value; save(); renderPreview(); });
$('programCong').addEventListener('input', (e) => { program().congregation = e.target.value; save(); renderPreview(); });

$('btnNewProgram').addEventListener('click', () => {
  const p = newProgram();
  p.congregation = program().congregation || '';
  state.programs.push(p); state.currentProgramId = p.id; save(); renderAll();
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
  state.publishers.push({ id: uid(), name, category: $('pubCategory').value });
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
  save(); renderPublishers(); renderParts(); renderPreview();
});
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
$('btnPrint').addEventListener('click', () => window.print());
$('btnPng').addEventListener('click', downloadPNG);
$('btnOfficial').addEventListener('click', () => window.open(officialUrl(), '_blank', 'noopener'));

renderAll();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
