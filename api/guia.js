'use strict';
/* Carga automática de la semana desde la Guía de actividades oficial (wol.jw.org).
   Solo se extraen títulos, referencias, canciones, minutos y estructura del
   programa; no se copia el texto largo de las publicaciones.
   Uso: GET /api/guia?fecha=2026-12-21  (cualquier día de la semana) */

const UA = 'Mozilla/5.0 (compatible; ProgramaCongregacion/1.0)';

function pad(n) { return String(n).padStart(2, '0'); }
function fmt(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
function addDays(d, n) { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x; }

/* Lunes y semana ISO de una fecha YYYY-MM-DD; null si no es válida. */
function isoWeekOf(fecha) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(fecha || '').trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
  if (isNaN(d) || fmt(d) !== m[0]) return null;
  const monday = addDays(d, -((d.getUTCDay() + 6) % 7));
  const thursday = addDays(monday, 3);
  const isoYear = thursday.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(isoYear, 0, 4, 12));
  const firstMonday = addDays(firstThursday, -((firstThursday.getUTCDay() + 6) % 7));
  const week = 1 + Math.round((monday - firstMonday) / (7 * 86400000));
  return { monday, sunday: addDays(monday, 6), isoYear, week };
}

function decodeEntities(s) {
  return String(s || '')
    .replace(/&nbsp;/gi, ' ').replace(/&mdash;/gi, '—').replace(/&ndash;/gi, '–')
    .replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ').trim();
}
function htmlLines(html) {
  const clean = String(html || '').replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');
  return decodeEntities(clean.replace(/<[^>]+>/g, '\n'))
    .split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}
function titleCase(s) {
  const t = String(s || '').trim().toLowerCase();
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
}
function minutesIn(text) {
  const m = /\((\d+)\s*mins?\.?\)/i.exec(text || '');
  return m ? Number(m[1]) : 0;
}
function songIn(text) {
  const m = /canci[oó]n\s+(\d+)/i.exec(text || '');
  return m ? Number(m[1]) : null;
}

/* Bloques por encabezado h1/h2/h3: {level, heading, body} con texto plano. */
function headingBlocks(html) {
  const clean = String(html || '').replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '');
  const re = /<h([123])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  const heads = [];
  let m;
  while ((m = re.exec(clean))) {
    heads.push({ level: Number(m[1]), heading: stripTags(m[2]), start: m.index, bodyStart: re.lastIndex });
  }
  return heads.map((h, i) => ({
    level: h.level,
    heading: h.heading,
    body: stripTags(clean.slice(h.bodyStart, i + 1 < heads.length ? heads[i + 1].start : clean.length))
  }));
}

const SECTION_MAP = {
  'TESOROS DE LA BIBLIA': 'Tesoros de la Biblia',
  'SEAMOS MEJORES MAESTROS': 'Seamos mejores maestros',
  'NUESTRA VIDA CRISTIANA': 'Nuestra vida cristiana'
};

/* Detalle corto y estructural de una parte (referencia, no texto largo). */
function partDetail(clave, body) {
  const text = String(body || '').replace(/^\(\d+\s*mins?\.?\)\s*/i, '');
  if (clave === 'lectura') {
    const ref = /^([1-3]?\s?[A-ZÁÉÍÓÚ][a-záéíóú]+\.?\s+\d+:\d+(?:\s*[-,]\s*\d+)*)/.exec(text);
    return ref ? ref[1].trim() : '';
  }
  if (clave === 'maestros') {
    const setting = /^([A-ZÁÉÍÓÚ ]{4,}?)\./.exec(text);
    const lesson = /\(([^)]{3,60})\)/.exec(text);
    const bits = [];
    if (setting) bits.push(titleCase(setting[1].trim()));
    if (lesson) bits.push(lesson[1].trim());
    return bits.join(' · ');
  }
  if (clave === 'estudio') {
    const ref = text.replace(/\s+([,.])/g, '$1').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
    return ref.length <= 90 ? ref : '';
  }
  return '';
}

function parseGuide(html) {
  const blocks = headingBlocks(html);
  const out = { rango: '', lectura: '', canciones: { apertura: null, intermedia: null, conclusion: null }, partes: [] };
  let section = '';
  blocks.forEach((b) => {
    const head = b.heading.replace(/\s+/g, ' ').trim();
    if (!head) return;
    if (b.level === 1 && !out.rango) { out.rango = titleCase(head); return; }
    if (b.level === 2 && SECTION_MAP[head.toUpperCase()]) { section = SECTION_MAP[head.toUpperCase()]; return; }
    if (b.level === 2 && !section && !out.lectura && head.length <= 40) { out.lectura = titleCase(head); return; }
    if (/palabras de introducci/i.test(head)) {
      if (out.canciones.apertura === null) out.canciones.apertura = songIn(head);
      out.partes.push({ numero: null, clave: 'introduccion', seccion: 'Apertura', titulo: 'Palabras de introducción', minutos: minutesIn(head) || 1, detalle: '' });
      return;
    }
    if (/palabras de conclusi/i.test(head)) {
      if (out.canciones.conclusion === null) out.canciones.conclusion = songIn(head);
      out.partes.push({ numero: null, clave: 'conclusion', seccion: 'Cierre', titulo: 'Palabras de conclusión', minutos: minutesIn(head) || 3, detalle: '' });
      return;
    }
    const numbered = /^(\d+)\.\s*(.+)$/.exec(head);
    if (numbered && section) {
      const titulo = numbered[2].replace(/^“\s+/, '“').trim();
      let clave = 'vida';
      if (section === 'Tesoros de la Biblia') {
        clave = /perlas/i.test(titulo) ? 'perlas' : (/lectura/i.test(titulo) ? 'lectura' : 'tesoros');
      } else if (section === 'Seamos mejores maestros') clave = 'maestros';
      else if (/estudio b[ií]blico de la congregaci/i.test(titulo)) clave = 'estudio';
      out.partes.push({
        numero: Number(numbered[1]), clave, seccion: section, titulo,
        minutos: minutesIn(b.body), detalle: partDetail(clave, b.body)
      });
      return;
    }
    if (/^canci[oó]n\s+\d+$/i.test(head) && section === 'Nuestra vida cristiana') {
      out.canciones.intermedia = songIn(head);
    }
  });
  /* En algunas guías las canciones y la introducción no son encabezados,
     sino líneas sueltas; se completan desde el texto en líneas. */
  const lines = htmlLines(html);
  const idxOf = (re) => lines.findIndex((l) => re.test(l));
  const songBetween = (from, to) => {
    for (let i = Math.max(0, from); i < lines.length && (to < 0 || i < to); i++) {
      const n = songIn(lines[i]);
      if (n && /^canci[oó]n\s+\d+/i.test(lines[i])) return n;
    }
    return null;
  };
  const tesorosIdx = idxOf(/^TESOROS DE LA BIBLIA$/i);
  const vidaIdx = idxOf(/^NUESTRA VIDA CRISTIANA$/i);
  const conclIdx = idxOf(/palabras de conclusi/i);
  if (out.canciones.apertura === null) out.canciones.apertura = songBetween(0, tesorosIdx);
  if (out.canciones.intermedia === null && vidaIdx >= 0) out.canciones.intermedia = songBetween(vidaIdx, conclIdx);
  if (out.canciones.conclusion === null && conclIdx >= 0) out.canciones.conclusion = songBetween(conclIdx, -1);
  if (!out.partes.some((p) => p.clave === 'introduccion')) {
    const introIdx = idxOf(/palabras de introducci/i);
    if (introIdx >= 0) {
      const mins = minutesIn(lines[introIdx]) || minutesIn(lines[introIdx + 1] || '') || 1;
      out.partes.unshift({ numero: null, clave: 'introduccion', seccion: 'Apertura', titulo: 'Palabras de introducción', minutos: mins, detalle: '' });
    }
  }
  return out;
}

function parseWatchtower(html, fallbackTitle) {
  const lines = htmlLines(html);
  const titleTag = /<title>([^<]*)<\/title>/i.exec(html || '');
  let titulo = fallbackTitle || '';
  if (!titulo && titleTag) titulo = decodeEntities(titleTag[1]).replace(/\s*[—-]\s*BIBLIOTECA EN L[IÍ]NEA.*$/i, '').trim();
  const songs = [];
  lines.forEach((l, i) => {
    const m = /^CANCI[OÓ]N\s+(\d+)$/i.exec(l);
    if (m) songs.push({ numero: Number(m[1]), nombre: lines[i + 1] && !/^\d/.test(lines[i + 1]) ? lines[i + 1] : '' });
  });
  return {
    titulo,
    cancionIntermedia: songs.length ? songs[0] : null,
    cancionConclusion: songs.length > 1 ? songs[songs.length - 1] : null
  };
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'es' }, redirect: 'follow' });
  if (!res.ok) { const e = new Error('wol respondió ' + res.status); e.status = res.status; throw e; }
  return res.text();
}

async function loadWeek(fecha) {
  const iso = isoWeekOf(fecha);
  if (!iso) return { status: 400, body: { ok: false, error: 'fecha_invalida', mensaje: 'Fecha no válida. Usa el formato AAAA-MM-DD.' } };
  const meetingsUrl = 'https://wol.jw.org/es/wol/meetings/r4/lp-s/' + iso.isoYear + '/' + iso.week;
  let meetings;
  try {
    meetings = await fetchText(meetingsUrl);
  } catch (e) {
    if (e.status === 404) {
      return { status: 404, body: { ok: false, error: 'semana_no_publicada', mensaje: 'Esa semana todavía no está publicada en la Guía de actividades oficial. Puedes llenarla a mano.' } };
    }
    return { status: 502, body: { ok: false, error: 'sin_conexion', mensaje: 'No se pudo consultar wol.jw.org. Revisa la conexión e inténtalo de nuevo.' } };
  }
  const docIds = [];
  const re = /href="\/es\/wol\/d\/r4\/lp-s\/(\d+)"/g;
  let m;
  while ((m = re.exec(meetings))) if (!docIds.includes(m[1])) docIds.push(m[1]);
  const guideId = docIds.find((id) => id.length >= 9) || docIds[0];
  const wtId = docIds.find((id) => id !== guideId);
  if (!guideId) {
    return { status: 404, body: { ok: false, error: 'semana_no_publicada', mensaje: 'Esa semana todavía no está publicada en la Guía de actividades oficial. Puedes llenarla a mano.' } };
  }
  /* Título de La Atalaya tal como lo lista la página de reuniones. */
  const mLines = htmlLines(meetings);
  const wtIdx = mLines.findIndex((l) => /estudio de la atalaya/i.test(l));
  const wtTitle = wtIdx >= 0 && mLines[wtIdx + 1] ? mLines[wtIdx + 1] : '';

  let guideHtml, wtHtml = '';
  try {
    [guideHtml, wtHtml] = await Promise.all([
      fetchText('https://wol.jw.org/es/wol/d/r4/lp-s/' + guideId),
      wtId ? fetchText('https://wol.jw.org/es/wol/d/r4/lp-s/' + wtId).catch(() => '') : Promise.resolve('')
    ]);
  } catch (e) {
    return { status: 502, body: { ok: false, error: 'sin_conexion', mensaje: 'No se pudo descargar la Guía de actividades. Revisa la conexión e inténtalo de nuevo.' } };
  }
  const guide = parseGuide(guideHtml);
  if (!guide.partes.length) {
    return { status: 404, body: { ok: false, error: 'semana_no_publicada', mensaje: 'Esa semana todavía no está publicada en la Guía de actividades oficial. Puedes llenarla a mano.' } };
  }
  const atalaya = wtHtml ? parseWatchtower(wtHtml, wtTitle) : { titulo: wtTitle, cancionIntermedia: null, cancionConclusion: null };
  return {
    status: 200,
    body: {
      ok: true,
      semana: {
        lunes: fmt(iso.monday),
        domingo: fmt(iso.sunday),
        rango: guide.rango,
        lectura: guide.lectura,
        isoAnio: iso.isoYear,
        isoSemana: iso.week,
        fuente: meetingsUrl
      },
      vida: { canciones: guide.canciones, partes: guide.partes },
      finde: { atalaya }
    }
  };
}

async function handler(req, res) {
  const url = new URL(req.url || '/', 'http://localhost');
  const fecha = url.searchParams.get('fecha') || url.searchParams.get('lunes') || '';
  const { status, body } = await loadWeek(fecha);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (status === 200) res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  else res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

module.exports = handler;
module.exports.loadWeek = loadWeek;
module.exports.isoWeekOf = isoWeekOf;
module.exports.parseGuide = parseGuide;
module.exports.parseWatchtower = parseWatchtower;
