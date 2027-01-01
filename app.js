'use strict';

const STORE_KEY = 'programaCongregacion_v1';
const LIMP_ORDEN = [7, 1, 2, 3, 4, 5, 6];
const LIMP_DEF = {
  7: ['Israel López', 'Jadhiel López'], 1: ['Mario Alarcón', 'José Ramírez'],
  2: ['David Zárate', 'Raúl Morales'], 3: ['Ricardo Martínez', 'Salvador Morales'],
  4: ['Leví González', 'Josué López'], 5: ['Isaías Vázquez', 'Rodolfo Rosales'],
  6: ['Maynor Calero', 'Hipólito Rosales']
};
const LIMP_EVENTOS_DEF = [
  { fecha: '2027-03-13', texto: 'Asamblea de circuito con el representante de la sucursal' },
  { fecha: '2027-03-22', texto: 'CONMEMORACIÓN' },
  { fecha: '2027-07-02', texto: 'ASAMBLEA REGIONAL' }
];
const LIMP_OPCIONES = ['Asamblea de circuito con el superintendente de circuito',
  'Visita a la congregación del superintendente de circuito',
  'Asamblea de circuito con el representante de la sucursal', 'CONMEMORACIÓN', 'ASAMBLEA REGIONAL'];

/* Página limpia de un mes guardado: vista normal sin configuración ni
   botones de edición; editar es un modo aparte que se activa a propósito. */
let cleanMonthStart = '';
let monthEditMode = false;
let dbEditId = '';
let dbEditPos = null; /* v44 posición ventana modificaciones */
let dbNewSel = 'Ancianos'; let dbNewBase = 'Ancianos'; let dbNewNameVal = ''; /* v47 agregar: categoría única deslizable */
let dbAddOpen = false; let dbAddPos = null; let dbNewEstado = ''; /* v58 agregar: Estado */ /* v48 ventana agregar/categorías flotante movible */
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
   El tercer valor es la letra roja de la lista original: precursor regular
   (confirmado por el usuario el 2026-12-28). */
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
  /* Grupo 6 exacto de la hoja Informe Mensual Grupo6 (2026-12-30):
     Pub. en orden de la hoja, luego Pre. Reg. y Pre. Aux. Raúl Morales
     es el superintendente (Reg): va en la semilla del grupo pero la
     migración lo deja solo como superintendente, sin bloque, para que
     el grupo sume los 17 de la hoja. */
  ['Calero, R. Maynor', 6, false],
  ['De Jesús, Tomasa', 6, false],
  ['Domínguez M. José', 6, false],
  ['Domínguez, M. Octavio', 6, false],
  ['Fuente, A. Carlos', 6, false],
  ['Fuente, Roberto', 6, false],
  ['Gutierrez, Estela', 6, false],
  ['Martínez, Verónica', 6, false],
  ['Mercado, Mayra', 6, false],
  ['Ortega, V. Erminia', 6, false],
  ['Rodriguez, Josue', 6, false],
  ['Rodríguez, Ana', 6, false],
  ['Rosales, Hipólito', 6, false],
  ['Vega, M. Verónica', 6, false],
  ['Calero, M. Úrsula', 6, true],
  ['Fuente, A. Fabiola', 6, false, 'pre-aux'],
  ['Vega, M. Samuel', 6, false, 'pre-aux'],
  ['Raúl Morales', 6, true],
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
/* v29: la letra roja de la foto original = precursor regular. Se marca una
   sola vez desde la semilla (nombre+grupo, por el duplicado Marta de López)
   sin borrar asignaciones; después el usuario lo cambia en Secretario y no
   se vuelve a imponer. David Zárate es anciano (confirmado 2026-12-28). */
function applyPrecursores(st) {
  if (!st || st.precursoresV1) return false;
  if (!Array.isArray(st.publishers)) st.publishers = [];
  const red = new Map(SEED_MEMBERS.map(([name, group, marked]) => [normName(name) + '|' + group, !!marked]));
  st.publishers.forEach((pub) => {
    if (pub.precursorRegular === undefined) {
      const key = normName(pub.name) + '|' + Number(pub.group || 0);
      pub.precursorRegular = red.has(key) ? red.get(key) : !!pub.marked;
    }
    if (normName(pub.name) === 'david zarate') {
      pub.category = 'Ancianos'; pub.sex = 'hombre'; pub.verified = true;
    }
  });
  st.precursoresV1 = true;
  return true;
}
function isHipolito(pub) { const n = pub ? normName(pub.name) : ''; return n === 'hipolito rosales' || n === 'rosales, hipolito'; }
function canPreside(pub) { return !!pub && (pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales') && pub.canPreside !== false; }

/* «¿Qué asignaciones puede hacer?» (2026-12-29): lista deslizable con TODAS
   las asignaciones —entre semana, fin de semana y tareas—. Sin marcar
   nada a mano, vale lo que permiten su categoría y las reglas de siempre;
   al tocar una casilla se guarda su lista en el teléfono
   (pub.puedeAsignaciones) y la asignación automática y el selector de
   nombres la respetan. Las que su categoría no permite salen apagadas. */
const ASIGNACIONES_PUEDE = [
  { grupo: 'Reunión de entre semana', items: [
    ['vida-presidente', 'Presidente de la reunión'],
    ['vida-presidente-aux', 'Presidente de la sala auxiliar'],
    ['vida-oracion', 'Oración'],
    ['introduccion', 'Palabras de introducción'],
    ['tesoros', 'Tesoros de la Biblia (discurso)'],
    ['perlas', 'Busquemos perlas escondidas'],
    ['lectura', 'Lectura de la Biblia (estudiante)'],
    ['maestros-estudiante', 'Seamos mejores maestros (estudiante)'],
    ['maestros-ayudante', 'Seamos mejores maestros (ayudante)'],
    ['discurso5', 'Discurso de 5 minutos'],
    ['vida', 'Nuestra vida cristiana (parte)'],
    ['vida15', 'Nuestra vida cristiana (15 minutos)'],
    ['estudio-conductor', 'Estudio bíblico de la congregación (conductor)'],
    ['estudio-lector', 'Estudio bíblico de la congregación (lector)'],
    ['conclusion', 'Palabras de conclusión']
  ] },
  { grupo: 'Reunión del fin de semana', items: [
    ['finde-presidente', 'Presidente del discurso público'],
    ['finde-oracion', 'Oración'],
    ['discurso-publico', 'Discurso público (discursante)'],
    ['hospitalidad', 'Hospitalidad'],
    ['atalaya-conductor', 'Estudio de La Atalaya (conductor)'],
    ['atalaya-lector', 'Estudio de La Atalaya (lector)'],
    ['anuncios', 'Anuncios']
  ] },
  { grupo: 'Tareas y limpieza', items: [
    ['acomodador-entrada', 'Acomodadores — entrada'],
    ['acomodador-auditorio', 'Acomodadores — auditorio'],
    ['microfono', 'Micrófonos'],
    ['audio-video', 'Audio y video'],
    ['plataforma', 'Plataforma'],
    ['limpieza-salon', 'Limpieza del Salón'],
    ['limpieza-banos', 'Limpieza de baños'],
    ['recepcion', 'Recepción / literatura'],
    ['grupo-super', 'Superintendente de grupo'],
    ['grupo-aux', 'Auxiliar de grupo']
  ] }
];
function puedeMarcar(pub, id) {
  if (!pub || !id) return false;
  if (isHipolito(pub)) return id === 'perlas' || id === 'vida15';
  const anc = pub.category === 'Ancianos', sie = pub.category === 'Siervos ministeriales';
  const hombre = pub.sex === 'hombre', mujer = pub.sex === 'mujer', menor = pub.ageGroup === 'menor';
  switch (id) {
    case 'vida-presidente': return anc;
    case 'vida-presidente-aux': case 'finde-presidente': return anc || sie;
    case 'vida-oracion': case 'finde-oracion': case 'vida15': return anc || sie;
    case 'tesoros': return anc || sie;
    case 'introduccion': case 'perlas': case 'conclusion':
    case 'estudio-conductor': case 'atalaya-conductor': case 'anuncios': return anc;
    case 'lectura': return hombre && !anc;
    case 'maestros-estudiante': case 'maestros-ayudante': return !!pub.sex && !anc && !sie;
    case 'discurso5': return hombre && !anc && !sie && !menor;
    case 'vida': return hombre && !menor;
    case 'estudio-lector': case 'atalaya-lector': return hombre && !menor;
    case 'discurso-publico': return hombre && (anc || sie);
    case 'hospitalidad': case 'limpieza-salon': case 'limpieza-banos': case 'recepcion': return !menor && !!pub.sex;
    case 'grupo-super': case 'grupo-aux': return anc || sie;
    default: return hombre && !menor; /* acomodadores, micrófonos, audio, plataforma, recepción */
  }
}
function puedeDefault(pub, id) {
  if (!puedeMarcar(pub, id)) return false;
  if (/presidente/.test(id)) return pub.canPreside !== false;
  return true;
}
function puedeDar(pub, id) {
  if (!pub || !id) return true;
  if (Array.isArray(pub.puedeAsignaciones)) return pub.puedeAsignaciones.includes(id);
  return puedeDefault(pub, id);
}
function asignacionIdParte(prog, part, field) {
  if (!part) return '';
  if (field === 'assistantId' || field === 'auxAssistantId') return 'maestros-ayudante';
  const t = normName(part.title || '');
  if (/discursante/.test(t)) return 'discurso-publico';
  const kind = autoKind(prog, part);
  if (kind === 'presidente') return prog && prog.template === 'finde' ? 'finde-presidente' : 'vida-presidente';
  if (kind === 'oracion') return prog && prog.template === 'finde' ? 'finde-oracion' : 'vida-oracion';
  if (kind === 'maestros') return 'maestros-estudiante';
  return ['introduccion','tesoros','perlas','lectura','discurso5','vida15','vida',
    'estudio-conductor','estudio-lector','conclusion','atalaya-conductor','atalaya-lector',
    'anuncios','hospitalidad'].includes(kind) ? kind : '';
}
function asignacionIdTarea(task) {
  const t = normName(task && task.title || '');
  if (/superintendente del grupo/.test(t)) return 'grupo-super';
  if (/auxiliar del grupo/.test(t)) return 'grupo-aux';
  if (/consejero|presidente de la sala auxiliar/.test(t)) return 'vida-presidente-aux';
  if (/acomodador/.test(t)) return /auditorio/.test(t) ? 'acomodador-auditorio' : 'acomodador-entrada';
  if (/microfono/.test(t)) return 'microfono';
  if (/audio/.test(t)) return 'audio-video';
  if (/plataforma/.test(t)) return 'plataforma';
  if (/limpieza/.test(t)) return /bano/.test(t) ? 'limpieza-banos' : 'limpieza-salon';
  if (/recepcion|literatura/.test(t)) return 'recepcion';
  if (/hospitalidad/.test(t)) return 'hospitalidad';
  if (/anuncio/.test(t)) return 'anuncios';
  if (/lector.*atalaya|atalaya.*lector/.test(t)) return 'atalaya-lector';
  if (/presidente.*discurso|discurso.*presidente/.test(t)) return 'finde-presidente';
  if (/discursante|discurso publico/.test(t)) return 'discurso-publico';
  return '';
}
function catLabel(c) {
  return c === 'Ancianos' ? 'Anciano' : c === 'Siervos ministeriales' ? 'Siervo ministerial' : c === 'Publicadores' ? 'Publicador' : c === 'Publicadoras' ? 'Publicadora' : c;
}
function isDiscurso5(part) { const t = normName(part && part.title || ''); return !!part && part.section === 'Seamos mejores maestros' && /(^|\s)discurso(\s|$)/.test(t) && !/publico/.test(t); }
function isPresidentTied(prog, part) {
  if (!prog || !part) return false;
  const t = normName(part.title || '');
  return /palabras de introduccion/.test(t) || /palabras de conclusion/.test(t) || (/cancion/.test(t) && /oracion/.test(t));
}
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
    if (isDiscurso5(part)) return 'El discurso es un solo hermano, sin ayudante';
    if (Array.isArray(pub.puedeAsignaciones) && !puedeDar(pub, asignacionIdParte(prog, part, field)))
      return 'No está marcado que puede dar esta asignación';
    return isHipolito(pub) ? 'Hipólito solo puede Perlas escondidas o una asignación de 15 minutos de Nuestra vida cristiana' : '';
  }
  const kind = partKind(prog, part);
  if (Array.isArray(pub.puedeAsignaciones) && asignacionIdParte(prog, part, field) &&
      !puedeDar(pub, asignacionIdParte(prog, part, field)))
    return 'No está marcado que puede dar esta asignación';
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
  const t = normName(part.title || '');
  const mujer = pub.sex === 'mujer';
  if (mujer && (part.section === 'Tesoros de la Biblia' || part.section === 'Nuestra vida cristiana' ||
      /perlas|lectura de la biblia|estudio biblico|conductor de la atalaya|lector de la atalaya|presidente|oracion/.test(t)))
    return 'Esta parte la hacen los hermanos';
  if (/discursante/.test(t) && mujer) return 'El discurso público lo dan los hermanos';
  if (/oracion/.test(t) && !(pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales'))
    return 'Las oraciones las dan siervos ministeriales o ancianos';
  if (/^presidente/.test(t) && !canPreside(pub))
    return 'Presidente: solo ancianos o siervos ministeriales marcados que pueden presidir';
  if (isDiscurso5(part) && mujer) return 'El discurso siempre es un hermano, sin ayudante';
  return '';
}
function cleanOldViolations(st) {
  let cleaned = 0;
  (st.programs || []).forEach((prog) => {
    (prog.parts || []).forEach((part) => {
      if (isDiscurso5(part)) {
        ['assistantId','auxAssistantId'].forEach((f) => {
          if (part[f] || (part.freeNames && part.freeNames[f])) cleaned++;
          part[f] = ''; if (part.freeNames) part.freeNames[f] = '';
        });
      }
      ['personId','assistantId','auxPersonId','auxAssistantId'].forEach((f) => {
        const pub = (st.publishers || []).find((x) => x.id === part[f]);
        if (pub && assignmentViolation(pub, prog, part, f)) { part[f] = ''; cleaned++; }
        /* Nombre libre viejo que es una persona de la lista y rompe la
           norma (p. ej. hermana en el Discurso): también se limpia. */
        const free = part.freeNames && part.freeNames[f];
        if (free) {
          const fpub = (st.publishers || []).find((x) => normName(x.name) === normName(free));
          if (fpub && assignmentViolation(fpub, prog, part, f)) { part.freeNames[f] = ''; cleaned++; }
        }
      });
    });
    /* Presidente de la sala auxiliar: solo quien puede presidir. */
    const cons = prog.consejeroTask;
    if (cons && (cons.personId || cons.freeName)) {
      const cpub = (st.publishers || []).find((x) => x.id === cons.personId) ||
        (cons.freeName ? (st.publishers || []).find((x) => normName(x.name) === normName(cons.freeName)) : null);
      if (cpub && (!canPreside(cpub) || isHipolito(cpub) || !puedeDar(cpub, 'vida-presidente-aux'))) { cons.personId = ''; cons.freeName = ''; cleaned++; }
    }
  });
  if (cleaned) st.cleanedOldAssignments = cleaned;
  return cleaned;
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

/* Dudas a verificar con un toque. Mientras no se confirme, la asignación
   automática no usa a esa persona en partes restringidas y lo avisa.
   La edad (joven/menor) solo se marca a mano: no se inventan edades. */
const VERIFY_CASES = [
  { name: 'Meltem Viveros', type: 'sex', q: '¿Meltem Viveros es hombre o mujer?' },
  { name: 'Jamin Martínez', type: 'sex', q: '¿Jamin Martínez es hombre o mujer?' },
  { name: 'Mainor Calero', type: 'confirm', q: '¿Mainor Calero es Maynor, el anciano? (en la lista venía «Mainor»)' },
  { name: 'Jadiel López', type: 'confirm', q: '¿Jadiel López es Jadhiel, el siervo ministerial?' },
  { name: 'Salvador Morales', type: 'confirm', q: '¿Salvador Morales es el siervo que en tu lista decía «SALVACIÓN»?' }
];
function verifyCaseFor(pub) {
  if (!pub || pub.verified) return null;
  const found = VERIFY_CASES.find((c) => normName(c.name) === normName(pub.name));
  if (found) return found;
  if (!pub.sex) return { name: pub.name, type: 'sex', q: '¿' + pub.name + ' es hombre o mujer?' };
  return null;
}
function needsVerify(pub) { return !!verifyCaseFor(pub); }
function verifyList() {
  return state.publishers.map((pub) => ({ pub, caso: verifyCaseFor(pub) })).filter((x) => x.caso);
}
function ageLabel(pub) {
  return pub && pub.ageGroup === 'joven' ? 'Joven' : (pub && pub.ageGroup === 'menor' ? 'Menor' : (pub && pub.ageGroup === 'adulto' ? 'Adulto' : ''));
}
function renderVerify() {
  const list = verifyList();
  const card = $('verifyCard');
  if (card) {
    card.innerHTML = '<h2>⚠ Verificar</h2>' + (list.length
      ? '' +
        list.map(({ pub, caso }) =>
          '<div class="verify-row"><div class="verify-q">' + esc(caso.q) + '</div><div class="verify-btns">' +
          (caso.type === 'sex'
            ? '<button class="btn btn-primary" type="button" data-verify-id="' + pub.id + '" data-answer="hombre">Hombre</button>' +
              '<button class="btn btn-primary" type="button" data-verify-id="' + pub.id + '" data-answer="mujer">Mujer</button>'
            : '<button class="btn btn-primary" type="button" data-verify-id="' + pub.id + '" data-answer="si">Sí, es él</button>' +
              '<button class="btn" type="button" data-verify-id="' + pub.id + '" data-answer="no">No</button>') +
          '</div></div>').join('')
      : '<p class="hint">✓ Sin dudas por verificar.</p>');
  }
  const home = $('homeVerify');
  if (home) {
    home.hidden = !list.length;
    home.innerHTML = list.length
      ? '⚠ Hay ' + list.length + ' duda(s) por verificar: <strong>' + list.map((x) => esc(x.pub.name)).join(', ') + '</strong>. ' +
        '<button class="btn" type="button" data-goto-verify="1">Verificar ahora</button>'
      : '';
  }
}
document.addEventListener('click', (e) => {
  const go = e.target.closest('[data-goto-verify]');
  if (go) {
    const tab = document.querySelector('[data-tab="publicadores"]');
    if (tab) tab.click();
    window.scrollTo(0, 0);
    return;
  }
  const btn = e.target.closest('[data-verify-id]');
  if (!btn) return;
  const pub = state.publishers.find((x) => x.id === btn.dataset.verifyId);
  if (!pub) return;
  const ans = btn.dataset.answer;
  pub.verified = true;
  if (ans === 'hombre' || ans === 'mujer') {
    pub.sex = ans;
    if (pub.category !== 'Ancianos' && pub.category !== 'Siervos ministeriales')
      pub.category = ans === 'mujer' ? 'Publicadoras' : 'Publicadores';
  } else if (ans === 'no') {
    /* No era él: deja de contar como anciano/siervo y queda como publicador. */
    pub.sex = 'hombre';
    pub.category = 'Publicadores';
  }
  save(); renderAll();
});

/* Agrega los miembros que falten sin duplicar (por nombre normalizado y grupo).
   Si la persona ya existe, solo completa su grupo y su marca si no los tenía. */
function ensureSeedMembers(st) {
  if (!st || st[SEED_FLAG]) return false;
  if (!Array.isArray(st.publishers)) st.publishers = [];
  SEED_MEMBERS.forEach(([name, group, marked, servicio], i) => {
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
    st.publishers.push({ id: 'pn-' + (i + 1), name, category: 'Publicadores', group, marked, precursorRegular: !!marked, servicio: servicio || '' });
  });
  (st.programs || []).forEach((pr) => { if (!pr.congregation) pr.congregation = 'Pueblo Nuevo'; });
  st[SEED_FLAG] = true;
  return true;
}


/* v103 Grupo 6 exacto de la hoja Informe Mensual Grupo6 (2026-12-30),
   donde está el usuario. Se aplica UNA vez a los datos guardados del
   teléfono (flag grupo6InformeV1) y no revierte cambios futuros.
   Empareja cada nombre de la hoja con la persona ya existente de nombre
   parecido para conservar su id, informes y asignaciones, y la renombra
   tal cual la hoja. Quien estaba en el Grupo 6 y no está en la hoja no
   se borra: pasa a Sin grupo con sus informes. Superintendente Raúl
   Morales (Reg): se mueve al Grupo 6 pero no entra en los bloques ni en
   el resumen, porque la hoja lista 17 y él va en el encabezado; así el
   resumen suma Pub. 17, Pre. Aux. 2, Pre. Reg. 1 (Calero, M. Úrsula). */
const GRUPO6_HOJA = [
  /* [nombre exacto, bloque, sexo, nombres parecidos ya en la app] */
  ['Calero, R. Maynor', '', 'hombre', ['Mainor Calero', 'Maynor Calero']],
  ['De Jesús, Tomasa', '', 'mujer', ['Tomasa de Jesús']],
  ['Domínguez M. José', '', 'hombre', ['José Domínguez', 'Josué Domínguez']],
  ['Domínguez, M. Octavio', '', 'hombre', ['Octavio Dominguez', 'Octavio Domínguez']],
  ['Fuente, A. Carlos', '', 'hombre', ['Roberto Carlos F', 'Carlos Fuente']],
  ['Fuente, Roberto', '', 'hombre', ['Roberto Fuentes']],
  ['Gutierrez, Estela', '', 'mujer', ['Estela González']],
  ['Martínez, Verónica', '', 'mujer', ['Veronica Martínez', 'Verónica Martínez']],
  ['Mercado, Mayra', '', 'mujer', ['Mayra Mercado']],
  ['Ortega, V. Erminia', '', 'mujer', ['Herminia Ortega']],
  ['Rodriguez, Josue', '', 'hombre', ['Josué Rodríguez']],
  ['Rodríguez, Ana', '', 'mujer', ['Ana Domínguez']],
  ['Rosales, Hipólito', '', 'hombre', ['Hipolito Rosales']],
  ['Vega, M. Verónica', '', 'mujer', ['Veronica de Vega']],
  ['Calero, M. Úrsula', 'pre-reg', 'mujer', ['Ursula de Calero']],
  ['Fuente, A. Fabiola', 'pre-aux', 'mujer', ['Fabiola de Fuentes']],
  ['Vega, M. Samuel', 'pre-aux', 'hombre', ['Samuel Vega']]
];
function applyGrupo6Informe(st) {
  if (!st || st.grupo6InformeV1) return false;
  if (!Array.isArray(st.publishers)) st.publishers = [];
  if (!st.groupLeaders || typeof st.groupLeaders !== 'object') st.groupLeaders = {};
  const usados = new Set();
  const buscar = (nombres) => {
    for (const nombre of nombres) {
      const key = normName(nombre);
      const cand = st.publishers.filter((x) => !usados.has(x.id) && normName(x.name) === key);
      const elegido = cand.find((x) => Number(x.group) === 6) || cand[0];
      if (elegido) return elegido;
    }
    return null;
  };
  const enHoja = [];
  GRUPO6_HOJA.forEach(([nombre, bloque, sexo, alias], i) => {
    let pub = buscar([nombre].concat(alias));
    if (!pub) {
      pub = { id: 'g6-' + (i + 1), name: nombre, category: sexo === 'mujer' ? 'Publicadoras' : 'Publicadores' };
      st.publishers.push(pub);
    }
    usados.add(pub.id);
    pub.name = nombre;
    pub.group = 6;
    pub.ordenGrupo = i + 1;
    pub.sex = sexo;
    pub.verified = true;
    pub.servicio = bloque;
    pub.precursorRegular = bloque === 'pre-reg';
    pub.marked = bloque === 'pre-reg';
    delete pub.superintendenteSinBloque;
    /* El auxiliar de la hoja va como Pub.; los demás conservan su
       categoría base (p. ej. Rosales, Hipólito sigue anciano). */
    if (nombre === 'Calero, R. Maynor') pub.category = 'Publicadores';
    else if (!pub.category || pub.category === 'Hermanas')
      pub.category = sexo === 'mujer' ? 'Publicadoras' : 'Publicadores';
    enHoja.push(pub);
  });
  /* Superintendente: Raúl Morales (Reg), antes en el Grupo 2. */
  let raul = buscar(['Raúl Morales']);
  if (!raul) {
    raul = { id: 'g6-super', name: 'Raúl Morales', category: 'Ancianos' };
    st.publishers.push(raul);
  }
  usados.add(raul.id);
  raul.name = 'Raúl Morales';
  raul.group = 6;
  raul.sex = 'hombre';
  raul.verified = true;
  raul.category = 'Ancianos';
  raul.servicio = 'pre-reg';
  raul.precursorRegular = true;
  raul.marked = true;
  raul.superintendenteSinBloque = true;
  delete raul.ordenGrupo;
  /* Quien estaba en el Grupo 6 y no está en la hoja: Sin grupo, sin borrar. */
  st.publishers.forEach((pub) => {
    if (Number(pub.group) === 6 && !usados.has(pub.id)) { pub.group = ''; delete pub.ordenGrupo; }
  });
  /* Encabezado del grupo: superintendente Raúl, auxiliar el usuario. */
  [1,2,3,4,5,6,7].forEach((g) => {
    if (!st.groupLeaders[g]) st.groupLeaders[g] = {};
    ['sup', 'aux'].forEach((which) => {
      const t = st.groupLeaders[g][which];
      if (t && t.personId === raul.id && !(g === 6 && which === 'sup')) { t.personId = ''; t.freeName = ''; }
    });
  });
  if (!st.groupLeaders[6].sup) st.groupLeaders[6].sup = { id: uid(), title: 'Superintendente del Grupo 6', personId: '', group: '', freeName: '' };
  if (!st.groupLeaders[6].aux) st.groupLeaders[6].aux = { id: uid(), title: 'Auxiliar del Grupo 6', personId: '', group: '', freeName: '' };
  st.groupLeaders[6].sup.personId = raul.id; st.groupLeaders[6].sup.freeName = '';
  st.groupLeaders[6].aux.personId = enHoja[0].id; st.groupLeaders[6].aux.freeName = '';
  st.grupo6InformeV1 = true;
  return true;
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function part(section, title, minutes, category) {
  return { id: uid(), section, title, minutes: minutes || 0, category: category || 'Todos', personId: '', assistantId: '', auxPersonId: '', auxAssistantId: '', note: '', freeNames: {} };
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
    part('Nuestra vida cristiana', 'Estudio bíblico de la congregación', 30, 'Ancianos'),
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
  /* 2 meses de la guía: inicio elegido y meses guardados por separado. */
  if (!st.twoMonthsStart) {
    const base = parseDate(st.monthStart) || new Date();
    st.twoMonthsStart = fmtDate(firstMondayOfGuideMonth(base));
  }
  if (!Array.isArray(st.savedMonths)) st.savedMonths = [];
  st.savedMonths = st.savedMonths.filter((m) => m && m.key && m.startMonday && Array.isArray(m.weekMondays));
  if (!ROLE_INFO[st.currentRole]) st.currentRole = 'coordinador';
  if (!st.viewMode) st.viewMode = 'entre';
  if (!st.lastAutoSummary) st.lastAutoSummary = null;
  if (!st.informes || typeof st.informes !== 'object' || Array.isArray(st.informes)) st.informes = {};
  if (!st.informesEnviados || typeof st.informesEnviados !== 'object' || Array.isArray(st.informesEnviados)) st.informesEnviados = {};
  if (!st.s21 || typeof st.s21 !== 'object' || Array.isArray(st.s21)) st.s21 = {};
  (st.publishers || []).forEach((pub) => { if (pub.ageGroup === undefined) pub.ageGroup = ''; });
  if (!st.homeWeekStart) st.homeWeekStart = '';
  if (!st.groupLeaders || typeof st.groupLeaders !== 'object') st.groupLeaders = {};
  [1,2,3,4,5,6,7].forEach((g) => { if (!st.groupLeaders[g]) st.groupLeaders[g] = {};
    if (!st.groupLeaders[g].sup) st.groupLeaders[g].sup = { id: uid(), title: 'Superintendente del Grupo ' + g, personId: '', group: '', freeName: '' };
    if (!st.groupLeaders[g].aux) st.groupLeaders[g].aux = { id: uid(), title: 'Auxiliar del Grupo ' + g, personId: '', group: '', freeName: '' }; });
  if (!Array.isArray(st.mechanicalTasks) || !st.mechanicalTasks.length) st.mechanicalTasks = ['Acomodadores — entrada','Acomodadores — auditorio','Micrófono 1','Micrófono 2','Audio y video','Plataforma','Limpieza del Salón','Recepción / literatura'].map((title) => ({ id: uid(), title, detail: '', personId: '', group: '', freeName: '', done: false }));
  if (!st.showWeeks) st.showWeeks = { w1: true, w2: false };
  ensureLimpieza(st);
  if (!st.viewOpts) st.viewOpts = { aux: true, main: true, desc: true, times: true, fmt: '12', start: '19:30' };
  (st.programs || []).forEach((pr) => {
    if (!Array.isArray(pr.tasks)) pr.tasks = defaultTasks(pr.template);
    if (!Array.isArray(pr.cleaning)) pr.cleaning = defaultCleaning();
    if (pr.reading === undefined) pr.reading = '';
    if (pr.startTime === undefined) pr.startTime = '';
    if (pr.guideLoadedFor === undefined) pr.guideLoadedFor = '';
    (pr.parts || []).forEach((x) => { if (x.auxPersonId === undefined) x.auxPersonId = ''; if (x.auxAssistantId === undefined) x.auxAssistantId = ''; if (x.note === undefined) x.note = ''; if (!x.freeNames) x.freeNames = {}; });
  });
  ensureSPData(st);
  cleanOldViolations(st);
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
        applyPrecursores(s);
        ensureState(s);
        applyGrupo6Informe(s);
        try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
        return s;
      }
    }
  } catch (e) { /* datos dañados: empezar de nuevo */ }
  const prog = newProgram();
  const fresh = ensureState({ programs: [prog], publishers: [], categories: DEFAULT_CATEGORIES.slice(), currentProgramId: prog.id, style: 'clasico' });
  ensureSeedMembers(fresh);
  applyRoles(fresh);
  applyPrecursores(fresh);
  applyGrupo6Informe(fresh);
  return fresh;
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function program() { return state.programs.find((p) => p.id === state.currentProgramId) || state.programs[0]; }
function publisherName(id) { const p = state.publishers.find((x) => x.id === id); return p ? p.name : ''; }
function slotName(part, field) {
  if (!part) return '';
  return (part.freeNames && part.freeNames[field]) || publisherName(part[field]);
}
function taskName(t) { return t ? (t.freeName || publisherName(t.personId)) : ''; }

/* Categorías que la app reconoce al asignar (2026-12-28): Ancianos,
   Siervos ministeriales (Siervos ms), Publicadores H. y Publicadoras M.
   Sin categoría o sexo claro: ⚠ Verificar, sin inventar. */
function catTag(pub) {
  if (!pub) return { label: '⚠ Verificar', cls: 'cat-verify' };
  if (pub.category === 'Ancianos') return { label: 'Anciano', cls: 'cat-anc' };
  if (pub.category === 'Siervos ministeriales') return { label: 'Siervo ms', cls: 'cat-sie' };
  if (pub.category === 'Publicadoras' || pub.sex === 'mujer') return { label: 'Publicadora · M.', cls: 'cat-m' };
  if (pub.category === 'Publicadores' && pub.sex === 'hombre') return { label: 'Publicador · H.', cls: 'cat-h' };
  return { label: '⚠ Verificar', cls: 'cat-verify' };
}
const SERVICIOS = [
  { id: '', label: 'Sin servicio especial' },
  { id: 'pre-reg', label: 'Pre. Reg.' },
  { id: 'pre-aux', label: 'Pre. Aux.' },
  { id: 'ms', label: 'Ms.' },
  { id: 'pre-esp', label: 'Pre. Especial' }
];
function servicioDe(pub) {
  if (!pub) return '';
  if (pub.servicio) return pub.servicio;
  return pub.precursorRegular ? 'pre-reg' : '';
}
function servicioLabel(pub) {
  const f = SERVICIOS.find((x) => x.id === servicioDe(pub));
  return f && f.id ? f.label : '';
}
function precursorChip(pub) {
  const label = servicioLabel(pub);
  if (!label) return '';
  return ' <span class="cat-chip cat-precursor">' + esc(label) + '</span>';
}
function pubNameHTML(pub) {
  const name = esc(pub ? pub.name : '');
  return pub && servicioDe(pub) === 'pre-reg' ? '<span class="pub-name-precursor">' + name + '</span>' : name;
}
function taskNameHTML(t) {
  const pub = t && t.personId ? state.publishers.find((x) => x.id === t.personId) : null;
  return pub ? pubNameHTML(pub) : esc(taskName(t));
}
function catChip(pub) {
  /* Una sola categoría visible (2026-12-29): si es Pre. Reg./Pre. Aux./Ms./
     Pre. Especial se ve solo esa; la anterior (Publicadora, Anciano…) se
     quita de la vista. Por dentro se guarda para las asignaciones. */
  const serv = precursorChip(pub);
  if (serv) return serv.trim();
  const t = catTag(pub);
  return '<span class="cat-chip ' + t.cls + '">' + esc(t.label) + (needsVerify(pub) && t.cls !== 'cat-verify' ? ' · ⚠ Verificar' : '') + '</span>';
}
/* Repeticiones en la semana y en el mes (2026-12-28): si el mismo
   hermano se repite, avisa con letra roja «Se repite». La oración y la
   conclusión del presidente no cuentan como repetición. */
function entryKey(id, free) { return id || (free ? 'free:' + normName(free) : ''); }
function progEntries(prog) {
  const out = [];
  (prog.parts || []).forEach((part) => {
    if (isPresidentTied(prog, part)) return;
    ['personId','assistantId','auxPersonId','auxAssistantId'].forEach((f) => {
      const k = entryKey(part[f], part.freeNames && part.freeNames[f]);
      if (k) out.push(k);
    });
  });
  return out; /* tareas/limpieza/consejero no cuentan como repetición de parte */
}
function repeatInfo(prog) {
  const week = new Set(), month = new Set();
  if (!prog) return { week, month };
  const start = parseDate(prog.weekStart);
  const mKey = start ? guideMonthKey(mondayOf(start)) : '';
  const wCount = {}, mCount = {};
  state.programs.forEach((pr) => {
    if (!['vida','finde'].includes(pr.template)) return;
    const sameWeek = prog.weekStart && pr.weekStart === prog.weekStart;
    const prStart = parseDate(pr.weekStart);
    const sameMonth = mKey && prStart && guideMonthKey(mondayOf(prStart)) === mKey;
    if (!sameWeek && !sameMonth) return;
    progEntries(pr).forEach((k) => {
      if (sameWeek) wCount[k] = (wCount[k] || 0) + 1;
      if (sameMonth) mCount[k] = (mCount[k] || 0) + 1;
    });
  });
  Object.keys(wCount).forEach((k) => {
    if (wCount[k] <= 1) return;
    const pub = state.publishers.find((x) => x.id === k);
    /* Ancianos/siervos son pocos y sirven en las dos reuniones de la
       semana por necesidad: no es repetición injustificada. */
    if (pub && (pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales')) return;
    week.add(k);
  });
  Object.keys(mCount).forEach((k) => {
    if (mCount[k] <= 1) return;
    const pub = state.publishers.find((x) => x.id === k);
    /* Ancianos/siervos son pocos: en un mes repiten por necesidad, no se marca.
       Solo se avisa cuando había otros elegibles (publicadores/as). */
    if (pub && (pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales')) return;
    month.add(k);
  });
  return { week, month };
}
function repeatedIds(prog) { return repeatInfo(prog).week; }
function repeatBadge(prog, key) {
  if (!key) return '';
  const info = repeatInfo(prog);
  if (info.week.has(key)) return ' <span class="rep-badge">Se repite</span>';
  if (info.month.has(key)) return ' <span class="rep-badge">Se repite</span>';
  return '';
}

/* ---------- Render: programa ---------- */
const $ = (id) => document.getElementById(id);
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
/* ---------- 2 meses de la guía: 1 página impresa por mes ----------
   Cada semana de guía pertenece al mes de su jueves (la mayoría de sus
   días): la semana del 30 nov. al 6 dic. es de diciembre y la del
   28 dic. al 3 ene. también, así diciembre de 2026 trae 5 semanas y
   enero de 2027 trae 4. Cada mes se genera y se guarda por separado
   (state.savedMonths + sus programas semanales en state.programs), se
   puede reabrir y se imprime en una sola página horizontal. */
function guideMonthKey(monday) {
  const thu = addDays(mondayOf(monday), 3);
  return thu.getFullYear() + '-' + String(thu.getMonth() + 1).padStart(2, '0');
}
function firstMondayOfGuideMonth(date) {
  let cur = mondayOf(date || new Date());
  const key = guideMonthKey(cur);
  while (guideMonthKey(addDays(cur, -7)) === key) cur = addDays(cur, -7);
  return cur;
}
function capFirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function guideMonthFromStart(startMonday) {
  const start = mondayOf(parseDate(startMonday) || new Date());
  const thu = addDays(start, 3);
  const key = guideMonthKey(start);
  const label = capFirst(thu.toLocaleDateString('es', { month: 'long' })) + ' ' + thu.getFullYear();
  const weeks = [];
  let cur = start;
  while (guideMonthKey(cur) === key && weeks.length < 6) { weeks.push(cur); cur = addDays(cur, 7); }
  return { key, label, startMonday: fmtDate(start), weeks, weekMondays: weeks.map(fmtDate), nextMonday: fmtDate(cur) };
}
function twoGuideMonths() {
  const m1 = guideMonthFromStart(state.twoMonthsStart);
  return [m1, guideMonthFromStart(m1.nextMonday)];
}
function shortWeekLabel(start) {
  const end = addDays(start, 6);
  const f = (d) => d.toLocaleDateString('es', { month: 'short' }).replace('.', '');
  return start.getMonth() === end.getMonth()
    ? start.getDate() + '–' + end.getDate() + ' ' + f(end) + '.'
    : start.getDate() + ' ' + f(start) + '.–' + end.getDate() + ' ' + f(end) + '.';
}
function savedMonthFor(info) {
  return (state.savedMonths || []).find((m) => m.key === info.key) || null;
}
function upsertSavedMonth(info, extra) {
  if (!Array.isArray(state.savedMonths)) state.savedMonths = [];
  let rec = savedMonthFor(info);
  if (!rec) { rec = { key: info.key }; state.savedMonths.push(rec); }
  rec.label = info.label;
  rec.startMonday = info.startMonday;
  rec.weekMondays = info.weekMondays.slice();
  rec.savedAt = new Date().toISOString();
  if (extra) Object.assign(rec, extra);
  state.savedMonths.sort((a, b) => String(a.key).localeCompare(String(b.key)));
  return rec;
}
function monthWeekPrograms(mondayStr) {
  const start = parseDate(mondayStr);
  return { vida: programForWeek(start, 'vida'), finde: programForWeek(start, 'finde') };
}
function autoSlotCounts(prog) {
  let total = 0, filled = 0;
  if (!prog) return { total, filled };
  prog.parts.forEach((part) => {
    const kind = autoKind(prog, part);
    if (kind === 'manual' || isPresidentTied(prog, part)) return;
    const fields = ['personId'];
    if (kind === 'maestros') fields.push('assistantId');
    if (isSalaPart(part)) { fields.push('auxPersonId'); if (kind === 'maestros') fields.push('auxAssistantId'); }
    fields.forEach((f) => { total++; if (part[f] || (part.freeNames && part.freeNames[f])) filled++; });
  });
  if (prog.template === 'finde') (prog.tasks || []).concat(prog.cleaning || []).forEach((t) => {
    total++; if (t.personId || t.group || t.freeName) filled++;
  });
  if (prog.template === 'vida') { total++; if (prog.consejeroTask && (prog.consejeroTask.personId || prog.consejeroTask.freeName)) filled++; }
  return { total, filled };
}
function monthStatus(info) {
  let createdWeeks = 0, guideWeeks = 0, total = 0, filled = 0;
  info.weekMondays.forEach((monday) => {
    const { vida, finde } = monthWeekPrograms(monday);
    if (vida && finde) createdWeeks++;
    if (vida && finde && vida.guideLoadedFor === monday && finde.guideLoadedFor === monday) guideWeeks++;
    (uiTab === 'vymc' ? [vida] : uiTab === 'coordinador' ? [finde] : [vida, finde]).forEach((prog) => {
      const c = autoSlotCounts(prog);
      total += c.total; filled += c.filled;
    });
  });
  return { createdWeeks, guideWeeks, total, filled, saved: savedMonthFor(info) };
}
function ensureGuideMonthPrograms(info) {
  let created = 0;
  const progs = [];
  info.weeks.forEach((start) => {
    ['vida', 'finde'].forEach((tpl) => {
      let prog = programForWeek(start, tpl);
      if (!prog) {
        prog = newProgram(weekRangeLabel(start), tpl, fmtDate(start));
        prog.date = fmtDate(tpl === 'finde' ? addDays(start, 6) : start);
        prog.congregation = program().congregation || 'Pueblo Nuevo';
        state.programs.push(prog); created++;
      } else {
        prog.weekStart = fmtDate(start);
        if (!prog.date) prog.date = fmtDate(tpl === 'finde' ? addDays(start, 6) : start);
      }
      progs.push(prog);
    });
  });
  return { progs, created };
}
/* Genera un mes completo, lo guarda por separado y carga sus semanas
   desde la Guía oficial conservando asignados, tareas y limpieza. */
async function generateGuideMonth(info, opts) {
  opts = opts || {};
  const { progs, created } = ensureGuideMonthPrograms(info);
  upsertSavedMonth(info, { guideWeeks: monthStatus(info).guideWeeks });
  save(); renderAll();
  setGuideStatus('Cargando ' + info.label + ' (' + info.weeks.length + ' semanas) desde la Guía de actividades oficial…', 'loading');
  const results = await Promise.all(progs.map((p) => loadGuideForProgram(p)));
  const status = monthStatus(info);
  upsertSavedMonth(info, { guideWeeks: status.guideWeeks });
  save(); renderAll();
  const failed = results.filter((r) => r && r.loaded === false).length;
  const msg = info.label + ' guardado: ' + info.weeks.length + ' semana(s), entre semana y fin de semana.' +
    ' Guía oficial cargada en ' + status.guideWeeks + ' de ' + info.weeks.length + ' semana(s).' +
    (created ? ' Se crearon ' + created + ' programa(s) nuevos; no se duplicó nada.' : ' Ya existía; no se duplicó nada.') +
    (failed ? ' Algunas semanas no se pudieron cargar (sin conexión o aún no publicadas).' : '');
  setGuideStatus((failed ? '⚠ ' : '✓ ') + msg, failed ? 'error' : 'ok');
  if (!opts.silent) alert(msg);
  return { info, progs, created, guideWeeks: status.guideWeeks, msg };
}
async function generateBothGuideMonths() {
  const [m1, m2] = twoGuideMonths();
  const r1 = await generateGuideMonth(m1, { silent: true });
  const r2 = await generateGuideMonth(m2, { silent: true });
  alert(r1.msg + '\n\n' + r2.msg);
}
/* Asignación automática de un mes completo o de los 2 meses: primero se
   asegura de que el mes esté generado y cargado desde la guía, y reparte
   en orden cronológico con historial compartido para rotar entre semanas. */
async function autoAssignGuideMonths(infos, label, scope) {
  scope = scope || uiTab;
  if (!state.publishers.length) { alert('Primero agrega publicadores en Secretario, en la base de datos.'); return; }
  for (const info of infos) await generateGuideMonth(info, { silent: true });
  const targetKeys = new Set(infos.map((i) => i.key || guideMonthKey(i.weeks[0])));
  const hist = { count: {}, last: {} };
  state.programs.forEach((pr) => {
    const st = parseDate(pr.weekStart);
    if (st && targetKeys.has(guideMonthKey(mondayOf(st)))) return;
    progEntries(pr).forEach((k) => { if (!k.startsWith('free:')) hist.count[k] = (hist.count[k] || 0) + 1; });
  });
  const lines = [];
  let totF = 0, totT = 0;
  infos.forEach((info) => {
    const progs = [];
    info.weekMondays.forEach((monday) => {
      const { vida, finde } = monthWeekPrograms(monday);
      /* Cada sección asigna solo lo suyo: VYMC solo Vida y Ministerio,
         Coordinador solo fin de semana y tareas, Inicio todo aparte. */
      if (scope !== 'coordinador' && vida) progs.push(vida);
      if (scope !== 'vymc' && finde) progs.push(finde);
    });
    progs.forEach((prog) => clearProgramAssignments(prog));
    const results = progs.map((prog) => assignProgramAuto(prog, hist, { fresh: true }));
    const filled = results.reduce((a, r) => a + r.filled, 0);
    const total = results.reduce((a, r) => a + r.total, 0);
    const newly = results.reduce((a, r) => a + r.newly, 0);
    totF += filled; totT += total;
    const repeats = [];
    const unfilled = [];
    const cleanGroups = [];
    results.forEach((r) => {
      const monday = parseDate(r.prog.weekStart) || info.weeks[0];
      const tag = shortWeekLabel(monday) + ' ' + (r.prog.template === 'finde' ? 'fin de semana' : 'entre semana');
      if (r.repeats.length) repeats.push(tag + ': ' + r.repeats.join(', '));
      r.unfilled.forEach((u) => unfilled.push(tag + ': ' + u));
      if (!cleanGroups.includes(r.cleanGroup)) cleanGroups.push(r.cleanGroup);
    });
    lines.push(info.label + ' (' + info.weeks.length + ' semanas): asignadas ' + filled + ' de ' + total +
      (newly ? ' (' + newly + ' nuevas ahora)' : ' (ya estaban asignadas)') +
      ' · repetidos en la misma reunión: ' + (repeats.length ? repeats.join('; ') : 'ninguno') +
      (scope === 'vymc' ? '.' : ' · limpieza: Grupo(s) ' + cleanGroups.join(', ') + ' rotando por semana.') +
      (unfilled.length ? ' Sin cubrir: ' + unfilled.join('; ') + '.' : ''));
    upsertSavedMonth(info, { guideWeeks: monthStatus(info).guideWeeks });
  });
  lines.push('Se rehizo todo el mes desde cero. Solo se conservó el tema y el discursante del discurso público.');
  state.lastAutoSummary = { label, lines, doubts: verifyList().map((x) => x.pub.name) };
  save(); renderAll();
  const doubts = state.lastAutoSummary.doubts;
  alert('Asignación automática lista (' + label + '): ' + totF + ' de ' + totT + ' asignadas.' +
    (doubts.length ? '\n⚠ Dudas por verificar: ' + doubts.join(', ') + '. No se usaron en partes restringidas; están en Secretario, en «Por verificar».' : ''));
}
function autoKind(prog, part) {
  const t = normName(part.title || '');
  if (/tema del discurso/.test(t)) return 'manual';
  if (/discursante/.test(t)) return 'manual';
  if (/^cancion( \d+)?( intermedia)?$/.test(t)) return 'manual';
  if (/cancion/.test(t) && /oracion/.test(t)) return 'oracion';
  if (/hospitalidad/.test(t)) return 'hospitalidad';
  if (/^anuncios/.test(t)) return 'anuncios';
  if (/conductor de la atalaya/.test(t)) return 'atalaya-conductor';
  if (/lector de la atalaya/.test(t)) return 'atalaya-lector';
  if (/perlas/.test(t)) return 'perlas';
  if (/^presidente/.test(t)) return 'presidente';
  if (/estudio biblico de la congregacion/.test(t) || part.guideKey === 'estudio-conductor' || part.guideKey === 'estudio-lector')
    return /lector/.test(t) || part.guideKey === 'estudio-lector' ? 'estudio-lector' : 'estudio-conductor';
  if (/lectura de la biblia/.test(t) || part.guideKey === 'lectura') return 'lectura';
  if (isDiscurso5(part)) return 'discurso5';
  if (part.section === 'Seamos mejores maestros') return 'maestros';
  if (/palabras de introduccion/.test(t)) return 'introduccion';
  if (/palabras de conclusion/.test(t)) return 'conclusion';
  if (part.section === 'Nuestra vida cristiana' && Number(part.minutes) === 15) return 'vida15';
  if (part.section === 'Nuestra vida cristiana') return 'vida';
  if (part.section === 'Tesoros de la Biblia') return 'tesoros';
  return 'generica';
}
const RESTRICTED_KINDS = ['presidente','perlas','estudio-conductor','atalaya-conductor','tesoros','introduccion','conclusion','anuncios','vida15','vida','lectura','estudio-lector','atalaya-lector','oracion','discurso5'];
function isRestrictedPart(prog, part) {
  return !!part && (part.category === 'Ancianos' || RESTRICTED_KINDS.includes(autoKind(prog, part)));
}
function isAssistantField(field) { return field === 'assistantId' || field === 'auxAssistantId'; }
function autoEligible(pub, prog, part, field, mainPub) {
  if (!pub || !prog || !part) return false;
  if (assignmentViolation(pub, prog, part, field)) return false;
  const kind = autoKind(prog, part);
  if (kind === 'manual')
    return asignacionIdParte(prog, part, field) === 'discurso-publico' &&
      pub.sex === 'hombre' && (pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales') &&
      puedeDar(pub, 'discurso-publico');
  if (!puedeDar(pub, asignacionIdParte(prog, part, field))) return false;
  if (isAssistantField(field)) {
    if (kind !== 'maestros') return false;
    if (pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales') return false;
    if (!pub.sex) return false;
    if (mainPub && mainPub.sex && pub.sex !== mainPub.sex) return false;
    return true;
  }
  if (needsVerify(pub) && isRestrictedPart(prog, part)) return false;
  if (part.category && part.category !== 'Todos' && pub.category !== part.category && kind !== 'presidente' && kind !== 'oracion') return false;
  const anc = pub.category === 'Ancianos', sie = pub.category === 'Siervos ministeriales';
  const hombre = pub.sex === 'hombre', mujer = pub.sex === 'mujer';
  const menor = pub.ageGroup === 'menor';
  switch (kind) {
    case 'presidente':
      return canPreside(pub) && (prog.template !== 'vida' || anc);
    case 'tesoros': case 'introduccion': case 'conclusion':
    case 'estudio-conductor': case 'atalaya-conductor': case 'anuncios': case 'perlas':
      return anc;
    case 'vida15':
      return anc || sie;
    case 'vida':
      return (anc || sie || hombre) && !mujer && !menor && !!pub.sex;
    case 'lectura':
      return hombre && !anc;
    case 'estudio-lector': case 'atalaya-lector':
      return hombre && !menor;
    case 'discurso5':
      return hombre && !menor && !anc && !sie;
    case 'maestros':
      return !!pub.sex && !anc && !sie;
    case 'oracion':
      return anc || sie;
    case 'hospitalidad':
      return !menor;
    default:
      return !menor;
  }
}
function autoRank(pub, kind, field) {
  const anc = pub.category === 'Ancianos', sie = pub.category === 'Siervos ministeriales';
  const menor = pub.ageGroup === 'menor', joven = pub.ageGroup === 'joven';
  if (isAssistantField(field)) return anc ? 3 : sie ? 2 : menor ? 1 : 0;
  switch (kind) {
    case 'maestros': return anc ? 3 : sie ? 2 : pub.sex === 'mujer' ? 0 : 1;
    case 'lectura': return anc ? 3 : menor ? 2 : sie ? 1 : 0;
    case 'estudio-lector': case 'atalaya-lector': return sie ? 0 : anc ? 2 : 1;
    case 'oracion': return anc ? 2 : joven ? 1 : 0;
    /* Vida cristiana 15 min: primero siervos, para reservar a los ancianos
       para presidente, Tesoros, Perlas, Estudio y conclusión y no repetir. */
    case 'vida15': return sie ? 0 : anc ? 1 : 2;
    case 'vida': return anc ? 0 : sie ? 1 : 2;
    case 'hospitalidad': return anc ? 2 : sie ? 1 : 0;
    default: return 0;
  }
}
function autoTaskEligible(pub, task) {
  if (!pub || isHipolito(pub)) return false;
  const asigId = asignacionIdTarea(task);
  if (asigId && !puedeDar(pub, asigId)) return false;
  if ((asigId === 'grupo-super' || asigId === 'grupo-aux') &&
      !(pub.category === 'Ancianos' || pub.category === 'Siervos ministeriales')) return false;
  const t = normName(task.title || '');
  if (/hospitalidad/.test(t)) return pub.ageGroup !== 'menor';
  if (/limpieza/.test(t)) return pub.ageGroup !== 'menor';
  return pub.sex === 'hombre' && pub.ageGroup !== 'menor';
}
function autoTaskRank(pub) {
  return pub.category === 'Ancianos' ? 2 : pub.ageGroup === 'joven' ? 0 : 0;
}
function usageHistory() {
  const count = {}, last = {};
  state.programs.forEach((pr) => {
    const when = pr.weekStart || pr.date || '';
    const add = (id) => { if (id) { count[id] = (count[id] || 0) + 1; if (when > (last[id] || '')) last[id] = when; } };
    pr.parts.forEach((part) => ['personId','assistantId','auxPersonId','auxAssistantId'].forEach((f) => add(part[f])));
    (pr.tasks || []).concat(pr.cleaning || []).forEach((t) => add(t.personId));
  });
  return { count, last };
}
function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0; return Math.abs(h); }
function pickAuto(pool, ctx) {
  const sorted = pool.slice().sort((a, b) => {
    const tier = (p) => ctx.usedProg.has(p.id) ? 3 : ctx.usedWeek.has(p.id) ? 2 : (ctx.usedMonth && ctx.usedMonth.has(p.id)) ? 1 : 0;
    if (tier(a) !== tier(b)) return tier(a) - tier(b);
    const ca = ctx.hist.count[a.id] || 0, cb = ctx.hist.count[b.id] || 0;
    const ra = ctx.rank(a), rb = ctx.rank(b);
    if (ctx.histFirst && ca !== cb) return ca - cb;
    if (ra !== rb) return ra - rb;
    if (ca !== cb) return ca - cb;
    const la = ctx.hist.last[a.id] || '', lb = ctx.hist.last[b.id] || '';
    if (la !== lb) return la < lb ? -1 : 1;
    return hashStr(ctx.seed + '|' + a.id) - hashStr(ctx.seed + '|' + b.id);
  });
  return sorted[0] || null;
}
function weekSiblingUsed(prog) {
  const used = new Set();
  if (!prog.weekStart) return used;
  state.programs.forEach((pr) => {
    if (pr.id === prog.id || pr.weekStart !== prog.weekStart) return;
    if (!['vida','finde'].includes(pr.template)) return;
    pr.parts.forEach((part) => ['personId','assistantId','auxPersonId','auxAssistantId'].forEach((f) => { if (part[f]) used.add(part[f]); }));
    (pr.tasks || []).concat(pr.cleaning || []).forEach((t) => { if (t.personId) used.add(t.personId); });
    if (pr.consejeroTask && pr.consejeroTask.personId) used.add(pr.consejeroTask.personId);
  });
  return used;
}
function monthUsedIds(prog) {
  const used = new Set();
  const start = parseDate(prog.weekStart);
  if (!start) return used;
  const mKey = guideMonthKey(mondayOf(start));
  state.programs.forEach((pr) => {
    if (pr.id === prog.id || !['vida','finde'].includes(pr.template)) return;
    const prStart = parseDate(pr.weekStart);
    if (!prStart || guideMonthKey(mondayOf(prStart)) !== mKey) return;
    progEntries(pr).forEach((k) => { if (!k.startsWith('free:')) used.add(k); });
    if (pr.consejeroTask && pr.consejeroTask.personId) used.add(pr.consejeroTask.personId);
  });
  return used;
}
function clearProgramAssignments(prog) {
  /* Rehacer desde cero: se borran todas las asignaciones del mes,
     también nombres libres viejos. Solo se conserva el tema y el
     discursante del discurso público, que son manuales. */
  prog.parts.forEach((part) => {
    if (autoKind(prog, part) === 'manual') return;
    ['personId','assistantId','auxPersonId','auxAssistantId'].forEach((f) => {
      part[f] = '';
      if (part.freeNames) part.freeNames[f] = '';
    });
  });
  if (prog.template === 'finde') (prog.tasks || []).concat(prog.cleaning || []).forEach((t) => { t.personId = ''; t.freeName = ''; t.group = ''; });
  if (prog.consejeroTask) { prog.consejeroTask.personId = ''; prog.consejeroTask.freeName = ''; prog.consejeroTask.group = ''; }
}
function assignProgramAuto(prog, hist, opts) {
  if (opts && opts.fresh) clearProgramAssignments(prog);
  const usedProg = new Set();
  prog.parts.forEach((part) => ['personId','assistantId','auxPersonId','auxAssistantId'].forEach((f) => { if (part[f]) usedProg.add(part[f]); }));
  (prog.tasks || []).concat(prog.cleaning || []).forEach((t) => { if (t.personId) usedProg.add(t.personId); });
  const usedWeek = weekSiblingUsed(prog);
  const usedMonth = monthUsedIds(prog);
  let total = 0, newly = 0;
  const unfilled = [];
  const slot = (label, filled, fill) => {
    total++;
    if (filled) return;
    if (fill()) newly++;
    else unfilled.push(label);
  };
  const syncPresident = () => {
    const pres = prog.parts.find((p) => /^presidente/i.test(p.title));
    if (!pres) return;
    prog.parts.forEach((p) => { if (isPresidentTied(prog, p)) { p.personId = pres.personId || ''; if (!p.freeNames) p.freeNames = {}; p.freeNames.personId = (pres.freeNames && pres.freeNames.personId) || ''; } });
  };
  syncPresident();
  prog.parts.forEach((part) => {
    const kind = autoKind(prog, part);
    if (kind === 'manual' || isPresidentTied(prog, part)) return;
    const fields = ['personId'];
    if (kind === 'maestros') fields.push('assistantId');
    if (isSalaPart(part)) { fields.push('auxPersonId'); if (kind === 'maestros') fields.push('auxAssistantId'); }
    fields.forEach((field) => {
      const label = part.title + (field === 'assistantId' ? ' (ayudante)' : field === 'auxPersonId' ? ' (sala auxiliar)' : field === 'auxAssistantId' ? ' (ayudante sala auxiliar)' : '');
      slot(label, !!(part[field] || (part.freeNames && part.freeNames[field])), () => {
        const mainId = field === 'assistantId' ? part.personId : field === 'auxAssistantId' ? part.auxPersonId : '';
        const mainPub = mainId ? state.publishers.find((x) => x.id === mainId) : null;
        if (isAssistantField(field) && !mainPub) return false;
        const pool = state.publishers.filter((pub) => autoEligible(pub, prog, part, field, mainPub));
        const chosen = pickAuto(pool, {
          usedProg, usedWeek, usedMonth, hist,
          rank: (pub) => autoRank(pub, kind, field), histFirst: kind === 'presidente',
          seed: (prog.weekStart || prog.date || '') + '|' + part.id + '|' + field
        });
        if (!chosen) return false;
        part[field] = chosen.id;
        usedProg.add(chosen.id); usedWeek.add(chosen.id); usedMonth.add(chosen.id);
        hist.count[chosen.id] = (hist.count[chosen.id] || 0) + 1;
        return true;
      });
    });
  });
  if (prog.template === 'vida') {
    if (!prog.consejeroTask) prog.consejeroTask = { id: uid(), title: 'Consejero de la sala auxiliar', personId: '', group: '', freeName: '' };
    slot('Presidente de la sala auxiliar', !!(prog.consejeroTask.personId || prog.consejeroTask.freeName), () => {
      const pool = state.publishers.filter((pub) => canPreside(pub) && !isHipolito(pub) && !needsVerify(pub) && puedeDar(pub, 'vida-presidente-aux'));
      const chosen = pickAuto(pool, { usedProg, usedWeek, usedMonth, hist, histFirst: true, rank: () => 0,
        seed: (prog.weekStart || '') + '|consejero' });
      if (!chosen) return false;
      prog.consejeroTask.personId = chosen.id;
      usedProg.add(chosen.id); usedWeek.add(chosen.id); usedMonth.add(chosen.id);
      hist.count[chosen.id] = (hist.count[chosen.id] || 0) + 1;
      return true;
    });
  }
  if (prog.template === 'finde') (prog.tasks || []).forEach((task) => {
    slot('Tarea: ' + task.title, !!(task.personId || task.group || task.freeName), () => {
      const pool = state.publishers.filter((pub) => autoTaskEligible(pub, task));
      const chosen = pickAuto(pool, {
        usedProg, usedWeek, usedMonth, hist, rank: autoTaskRank,
        seed: (prog.weekStart || prog.date || '') + '|tarea|' + task.id
      });
      if (!chosen) return false;
      task.personId = chosen.id;
      usedProg.add(chosen.id); usedWeek.add(chosen.id); usedMonth.add(chosen.id);
      hist.count[chosen.id] = (hist.count[chosen.id] || 0) + 1;
      return true;
    });
  });
  const monday = parseDate(prog.weekStart || prog.date);
  const cleanGroup = monday ? (Math.floor(monday.getTime() / (7 * 86400000)) % 7 + 7) % 7 + 1 : 1;
  if (prog.template === 'finde') (prog.cleaning || []).forEach((task) => {
    slot(task.title, !!(task.personId || task.group || task.freeName), () => {
      task.group = cleanGroup;
      return true;
    });
  });
  syncPresident();
  let filled = 0;
  prog.parts.forEach((part) => {
    if (autoKind(prog, part) === 'manual' || isPresidentTied(prog, part)) return;
    const fields = ['personId'];
    if (autoKind(prog, part) === 'maestros') fields.push('assistantId');
    if (isSalaPart(part)) { fields.push('auxPersonId'); if (autoKind(prog, part) === 'maestros') fields.push('auxAssistantId'); }
    fields.forEach((f) => { if (part[f] || (part.freeNames && part.freeNames[f])) filled++; });
  });
  if (prog.template === 'finde') (prog.tasks || []).concat(prog.cleaning || []).forEach((t) => { if (t.personId || t.group || t.freeName) filled++; });
  if (prog.template === 'vida' && prog.consejeroTask && (prog.consejeroTask.personId || prog.consejeroTask.freeName)) filled++;
  const rInfo = repeatInfo(prog);
  const repeats = Array.from(rInfo.week).map(publisherName).filter(Boolean);
  const repeatsMonth = Array.from(rInfo.month).map(publisherName).filter(Boolean);
  return { prog, total, filled, newly, unfilled, repeats, repeatsMonth, cleanGroup };
}
function renderAutoSummary() {
  const sum = state.lastAutoSummary;
  ['autoSummary', 'autoSummaryHome', 'autoSummaryMonths'].forEach((id) => {
    const el = $(id); if (!el) return;
    if (!sum) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;
    el.innerHTML = '<strong>🤖 Asignación automática — ' + esc(sum.label) + '</strong><ul>' +
      sum.lines.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul>' +
      (sum.doubts && sum.doubts.length
        ? '<p style="margin:8px 0 0">⚠ Dudas por verificar: <strong>' + sum.doubts.map(esc).join(', ') + '</strong>. No se usaron en partes restringidas.</p>' +
          '<button class="btn" type="button" data-goto-verify="1">Verificar ahora</button>'
        : '<p style="margin:8px 0 0">✓ Sin dudas por verificar.</p>');
  });
}
function autoAssignAll(progs, label) {
  if (!state.publishers.length) { alert('Primero agrega publicadores en Secretario, en la base de datos.'); return; }
  const hist = usageHistory();
  const results = progs.map((prog) => assignProgramAuto(prog, hist));
  const lines = results.map((r) => {
    const name = r.prog.template === 'finde' ? 'Fin de semana' : r.prog.template === 'tecnicas' ? 'Tareas técnicas' : 'Entre semana';
    let line = name + ': asignadas ' + r.filled + ' de ' + r.total +
      (r.newly ? ' (' + r.newly + ' nuevas ahora)' : ' (ya estaban asignadas)') +
      ' · repetidos: ' + (r.repeats.length ? r.repeats.join(', ') : 'ninguno') +
      ' · limpieza: Grupo ' + r.cleanGroup + '.';
    if (r.unfilled.length) line += ' Sin cubrir: ' + r.unfilled.join('; ') + '.';
    return line;
  });
  lines.push('El tema y el discursante del discurso público siguen manuales.');
  state.lastAutoSummary = { label, lines, doubts: verifyList().map((x) => x.pub.name) };
  save(); renderAll();
  const totF = results.reduce((a, r) => a + r.filled, 0);
  const totT = results.reduce((a, r) => a + r.total, 0);
  const doubts = state.lastAutoSummary.doubts;
  alert('Asignación automática lista: ' + totF + ' de ' + totT + ' asignadas.' +
    (doubts.length ? '\n⚠ Dudas por verificar: ' + doubts.join(', ') + '. Están en Secretario, en «Por verificar».' : ''));
}
function autoAssign() { autoAssignAll([program()], program().title || 'esta reunión'); }

/* ---------- Ventana de nombres al tocar un nombre en la hoja ---------- */
let pickerCtx = null;
function pickerRuleText(prog, part, field) {
  if (!part) return 'Elige de la lista o escribe un nombre libre.';
  const kind = autoKind(prog, part);
  if (isAssistantField(field)) return 'Ayudante: mismo sexo que el participante (mujer con mujer, hombre con hombre).';
  if (['tesoros','introduccion','conclusion','estudio-conductor','atalaya-conductor','anuncios','perlas'].includes(kind))
    return 'Asignación de ancianos: solo sale la lista de ancianos' + (kind === 'perlas' ? ' (Hipólito sí puede Perlas)' : '') + '.';
  if (kind === 'vida15') return 'Solo ancianos o siervos ministeriales' + ' (Hipólito sí puede esta parte).';
  if (kind === 'lectura') return 'Lectura de la Biblia: solo hermanos (publicadores, siervos o jóvenes).';
  if (kind === 'estudio-lector' || kind === 'atalaya-lector') return 'Lector: solo hermanos (siervos o publicadores).';
  if (kind === 'maestros') return 'Demostración: publicadores, publicadoras y jóvenes; el ayudante será del mismo sexo.';
  if (kind === 'oracion') return 'Oración: siervos ministeriales o ancianos.';
  if (kind === 'presidente') return 'Presidente: ancianos o siervos ministeriales marcados que pueden presidir' + (prog.template === 'vida' ? ' (entre semana, ancianos)' : '') + '.';
  if (kind === 'discurso5') return 'Discurso de 5 minutos: un solo hermano en cada sala.';
  if (part.category && part.category !== 'Todos') return 'Solo salen los de la categoría «' + part.category + '».';
  return 'Solo salen los que pueden hacer esta parte según las reglas.';
}
function pickerPool() {
  const { prog, part, task, field } = pickerCtx;
  if (task) return state.publishers.filter((pub) => autoTaskEligible(pub, task) || (pickerCtx.kind === 'cleaning' && pub.ageGroup !== 'menor' && puedeDar(pub, asignacionIdTarea(task))));
  const mainId = field === 'assistantId' ? part.personId : field === 'auxAssistantId' ? part.auxPersonId : '';
  const mainPub = mainId ? state.publishers.find((x) => x.id === mainId) : null;
  return state.publishers.filter((pub) => autoEligible(pub, prog, part, field, mainPub));
}
function renderPickerList() {
  const q = normName($('pickerSearch').value || '');
  const pool = pickerPool().filter((pub) => !q || normName(pub.name).includes(q));
  const currentId = pickerCtx.task ? pickerCtx.task.personId : pickerCtx.part[pickerCtx.field];
  const groups = ['Ancianos', 'Siervos ministeriales', 'Publicadores', 'Publicadoras'];
  let html = '';
  if (pickerCtx.kind === 'cleaning' && !q) {
    html += '<div class="picker-group">Grupo de predicación</div>' +
      [1,2,3,4,5,6,7].map((g) =>
        '<button class="picker-item' + (Number(pickerCtx.task.group) === g ? ' current' : '') + '" type="button" data-pick-group="' + g + '">Grupo ' + g + (Number(pickerCtx.task.group) === g ? ' ✓' : '') + '</button>').join('');
  }
  groups.concat(['Otros']).forEach((g) => {
    const list = pool.filter((pub) => g === 'Otros' ? !groups.includes(pub.category) : pub.category === g)
      .slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (!list.length) return;
    html += '<div class="picker-group">' + esc(g) + ' (' + list.length + ')</div>' + list.map((pub) =>
      '<button class="picker-item' + (pub.id === currentId ? ' current' : '') + '" type="button" data-pick-id="' + pub.id + '">' +
      pubNameHTML(pub) + (pub.id === currentId ? ' ✓' : '') + ' ' + catChip(pub) +
      '<small>' + esc([ageLabel(pub), pub.group ? 'Grupo ' + pub.group : ''].filter(Boolean).join(' · ')) + '</small></button>').join('');
  });
  $('pickerList').innerHTML = html || '<p class="empty">Nadie con ese nombre.</p>';
}
function openPicker(ctx) {
  pickerCtx = ctx;
  const fieldLabel = { personId: '', assistantId: ' — ayudante', auxPersonId: ' — sala auxiliar', auxAssistantId: ' — ayudante sala auxiliar' }[ctx.field] || '';
  $('pickerTitle').textContent = ctx.task ? ctx.task.title : ctx.part.title + fieldLabel;
  $('pickerRule').textContent = ''; $('pickerRule').hidden = true;
  $('pickerSearch').value = '';
  $('pickerFree').value = ctx.task ? (ctx.task.freeName || '') : ((ctx.part.freeNames && ctx.part.freeNames[ctx.field]) || '');
  renderPickerList();
  $('pickerOverlay').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closePicker() {
  $('pickerOverlay').hidden = true;
  document.body.style.overflow = '';
  pickerCtx = null;
}
function applyPicker(mutator) {
  mutator();
  save(); closePicker(); renderAll();
}
document.addEventListener('click', (e) => {
  const nameBtn = e.target.closest('[data-pick-prog]');
  if (nameBtn) {
    const prog = state.programs.find((x) => x.id === nameBtn.dataset.pickProg);
    if (!prog) return;
    if (nameBtn.dataset.pickTask) {
      const kind = nameBtn.dataset.pickKind;
      const task = (prog[kind] || []).find((x) => x.id === nameBtn.dataset.pickTask);
      if (task) openPicker({ prog, task, kind, field: 'personId' });
    } else {
      const part = prog.parts.find((x) => x.id === nameBtn.dataset.pickPart);
      if (part) openPicker({ prog, part, field: nameBtn.dataset.pickField || 'personId' });
    }
    return;
  }
  if (!pickerCtx) return;
  const pick = e.target.closest('[data-pick-id]');
  if (pick) {
    const id = pick.dataset.pickId;
    applyPicker(() => {
      if (pickerCtx.task) { pickerCtx.task.personId = id; pickerCtx.task.group = ''; pickerCtx.task.freeName = ''; }
      else { pickerCtx.part[pickerCtx.field] = id; if (!pickerCtx.part.freeNames) pickerCtx.part.freeNames = {}; pickerCtx.part.freeNames[pickerCtx.field] = ''; }
    });
    return;
  }
  const grp = e.target.closest('[data-pick-group]');
  if (grp && pickerCtx.task) {
    const g = Number(grp.dataset.pickGroup);
    applyPicker(() => { pickerCtx.task.group = g; pickerCtx.task.personId = ''; pickerCtx.task.freeName = ''; });
  }
});
if ($('pickerOverlay')) {
  $('pickerSearch').addEventListener('input', renderPickerList);
  $('pickerClose').addEventListener('click', closePicker);
  $('pickerOverlay').addEventListener('click', (e) => { if (e.target === $('pickerOverlay')) closePicker(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pickerCtx) closePicker(); });
  $('pickerFreeBtn').addEventListener('click', () => {
    const name = $('pickerFree').value.trim();
    if (!name || !pickerCtx) { alert('Escribe el nombre libre primero.'); return; }
    applyPicker(() => {
      if (pickerCtx.task) { pickerCtx.task.freeName = name; pickerCtx.task.personId = ''; pickerCtx.task.group = ''; }
      else { if (!pickerCtx.part.freeNames) pickerCtx.part.freeNames = {}; pickerCtx.part.freeNames[pickerCtx.field] = name; pickerCtx.part[pickerCtx.field] = ''; }
    });
  });
  $('pickerClear').addEventListener('click', () => {
    if (!pickerCtx) return;
    applyPicker(() => {
      if (pickerCtx.task) { pickerCtx.task.personId = ''; pickerCtx.task.group = ''; pickerCtx.task.freeName = ''; }
      else { pickerCtx.part[pickerCtx.field] = ''; if (pickerCtx.part.freeNames) pickerCtx.part.freeNames[pickerCtx.field] = ''; }
    });
  });
}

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
      out.push(guideDesiredPart('estudio-conductor', p.seccion, titulo, p.minutos, 'Ancianos', p.detalle));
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
  ['guideStatus', 'homeGuideStatus', 'monthsGuideStatus'].forEach((id) => {
    const el = $(id); if (el) { el.hidden = true; el.textContent = ''; }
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
/* ===== Interfaz nueva 2026-12-28: Inicio por meses, hoja S-140,
   pestañas Secretario / Coordinador / SP / VYMC; asignar en SP y VYMC,
   base de datos en Secretario y tuerca solo para configurar (v13).
   Roles v15: reunión pública y tareas/limpieza en Coordinador;
   VYMC solo Vida y Ministerio Cristiano (entre semana).
   Los datos viven en el mismo localStorage de siempre: nada se pierde. */
const VERSION = 'v105';
let uiGroup = -1;
let uiInformes = false;
let uiHistorial = false;
let uiInformeGrupo = 1;
let uiInformeMes = '';
let uiS21 = '';
let uiS21Anio = 0;
let s21Query = '';
let uiTab = 'inicio';
let uiMonthKey = state.uiMonth || '';
let dbQuery = '';

/* v87 deslizar para volver (2026-12-29): la app no registraba historial,
   así que el gesto de deslizar desde el borde (atrás del teléfono) salía
   de la aplicación en vez de regresar a Secretario. Cada pantalla interna
   (pestaña, grupo, informes, historial, libro, capítulo, configuración)
   guarda su estado en el historial; deslizar o el botón atrás regresa a
   la pantalla anterior dentro de la app, y solo al llegar a Inicio el
   gesto sale, como en cualquier app. */
function navSnapshot() {
  return { pcNav: 1, tab: uiTab, group: uiGroup, informes: uiInformes, historial: uiHistorial,
    informeGrupo: uiInformeGrupo, informeMes: uiInformeMes, libro: uiLibro, libroCap: uiLibroCap, spSemana: spSemanaKey, spVista: spVista, s21: uiS21, s21Anio: uiS21Anio };
}
function navSame(a, b) {
  return a && b && a.tab === b.tab && a.group === b.group && a.informes === b.informes &&
    a.historial === b.historial && a.informeGrupo === b.informeGrupo && a.informeMes === b.informeMes &&
    a.libro === b.libro && a.libroCap === b.libroCap && a.spSemana === b.spSemana && a.spVista === b.spVista && a.s21 === b.s21 && a.s21Anio === b.s21Anio;
}
function navPush() {
  try {
    const snap = navSnapshot();
    const cur = history.state;
    if (cur && cur.pcNav && navSame(cur, snap)) return;
    snap.depth = (cur && cur.pcNav ? (cur.depth || 0) : 0) + 1;
    history.pushState(snap, '');
  } catch (err) { /* sin historial, la app sigue igual */ }
}
function navBackOr(fallback) {
  try {
    const cur = history.state;
    if (cur && cur.pcNav && (cur.depth || 0) > 0) { history.back(); return; }
  } catch (err) { /* sigue con el regreso directo */ }
  fallback();
}
function navInit() {
  try {
    const snap = navSnapshot(); snap.depth = 0;
    history.replaceState(snap, '');
    window.addEventListener('popstate', (e) => {
      const st = e.state;
      if (!st || !st.pcNav) return;
      uiTab = st.tab; uiGroup = st.group; uiInformes = st.informes; uiHistorial = st.historial;
      uiInformeGrupo = st.informeGrupo; uiInformeMes = st.informeMes;
      uiLibro = st.libro; uiLibroCap = st.libroCap; spSemanaKey = st.spSemana || ''; spVista = st.spVista || ''; spPick = null;
      uiS21 = st.s21 || ''; uiS21Anio = st.s21Anio || 0;
      dbEditId = ''; dbEditPos = null; dbAddOpen = false; dbAddPos = null; puntosAbierto = false;
      renderAll(); window.scrollTo(0, 0);
    });
  } catch (err) { /* sin historial, la app sigue igual */ }
}
function congName() { return state.congregation || (program() && program().congregation) || 'Pueblo Nuevo'; }
function startTime() { return (state.viewOpts && state.viewOpts.start) || '19:30'; }
function setGuideStatus(message, kind) {
  /* Sin cuadro del mes/guía en ninguna sección del pie (Inicio,
     Secretario, Coordinador, SP, VYMC) ni en los libros. */
  const el = document.getElementById('guideStatus');
  if (el) { el.hidden = true; el.textContent = ''; }
}
function monthInfoByKey(key) {
  const m = /^(\d{4})-(\d{2})$/.exec(key || '');
  if (!m) return guideMonthFromStart(fmtDate(firstMondayOfGuideMonth(new Date())));
  return guideMonthFromStart(fmtDate(firstMondayOfGuideMonth(new Date(+m[1], +m[2] - 1, 15, 12))));
}
function monthLabelShort(info) {
  const thu = addDays(info.weeks[0], 3);
  return thu.toLocaleDateString('es', { month: 'short' }).replace('.', '') + '. de ' + thu.getFullYear();
}
function monthList() {
  const out = [];
  const seen = new Set();
  const base = firstMondayOfGuideMonth(new Date());
  for (let i = -2; i <= 6; i++) {
    const d = new Date(base.getFullYear(), base.getMonth() + i, 15, 12);
    const info = guideMonthFromStart(fmtDate(firstMondayOfGuideMonth(d)));
    if (!seen.has(info.key)) { seen.add(info.key); out.push(info); }
  }
  (state.savedMonths || []).forEach((rec) => {
    if (!seen.has(rec.key)) { seen.add(rec.key); out.push(monthInfoByKey(rec.key)); }
  });
  return out.sort((a, b) => a.key.localeCompare(b.key));
}
function currentMonthInfo() {
  if (!uiMonthKey) uiMonthKey = guideMonthKey(new Date());
  return monthInfoByKey(uiMonthKey);
}
async function openMonth(key) {
  uiMonthKey = key; state.uiMonth = key; save();
  const info = currentMonthInfo();
  renderAll();
  setGuideStatus('Cargando ' + info.label + ' desde la Guía de actividades oficial…', 'loading');
  const { progs } = ensureGuideMonthPrograms(info);
  upsertSavedMonth(info, {});
  save(); renderAll();
  const results = await Promise.all(progs.map((p) => loadGuideForProgram(p)));
  const status = monthStatus(info);
  upsertSavedMonth(info, { guideWeeks: status.guideWeeks });
  save(); renderAll();
  const failed = results.filter((r) => r && r.loaded === false).length;
  setGuideStatus(failed
    ? '⚠ ' + info.label + ': la guía cargó en ' + status.guideWeeks + ' de ' + info.weeks.length + ' semanas. Las que faltan puede que aún no estén publicadas o falte conexión.'
    : '✓ ' + info.label + ' listo: guía cargada en las ' + info.weeks.length + ' semanas, con todos los temas.', failed ? 'error' : 'ok');
}
function fmtClock(mins) {
  let h = Math.floor(mins / 60) % 24; const m = mins % 60;
  const ap = h >= 12 ? 'p. m.' : 'a. m.'; h = h % 12 || 12;
  return h + ':' + String(m).padStart(2, '0') + ' ' + ap;
}
function nameBtn(prog, part, field, placeholder) {
  const name = slotName(part, field);
  const pub = state.publishers.find((x) => x.id === part[field]);
  const viol = pub && assignmentViolation(pub, prog, part, field);
  const key = entryKey(part[field], part.freeNames && part.freeNames[field]);
  const badge = name ? repeatBadge(prog, key) : '';
  const cls = 'name-btn' + (name ? '' : ' empty') + (badge || viol ? ' rep' : '');
  return '<button type="button" class="' + cls + '" data-pick-prog="' + prog.id + '" data-pick-part="' + part.id +
    '" data-pick-field="' + field + '">' + esc(name || placeholder || 'Tocar para asignar') + badge + (viol ? ' ⛔' : '') + '</button>';
}
function pairBtns(prog, part, mainField, asstField) {
  let h = nameBtn(prog, part, mainField);
  if (autoKind(prog, part) === 'maestros') h += '<span class="pair-sep">/</span>' + nameBtn(prog, part, asstField, 'Ayudante');
  return h;
}
const RIBBON = {
  'Tesoros de la Biblia': 'ribbon-tesoros',
  'Seamos mejores maestros': 'ribbon-maestros',
  'Nuestra vida cristiana': 'ribbon-vida',
  'Discurso público': 'ribbon-tesoros',
  'Estudio de La Atalaya': 'ribbon-vida'
};
function taskRowsHTML(prog) {
  const tasks = (prog.tasks || []).concat(prog.cleaning || []);
  return tasks.map((t) =>
    '<div class="srow"><span class="stime"></span><span class="stitle">' + esc(t.title) + '</span>' +
    '<span class="who aux"></span><span class="who main"><button type="button" class="name-btn' + (taskName(t) || t.group ? '' : ' empty') +
    (taskName(t) && repeatBadge(prog, entryKey(t.personId, t.freeName)) ? ' rep' : '') +
    '" data-pick-prog="' + prog.id + '" data-pick-task="' + t.id + '" data-pick-kind="' +
    ((prog.cleaning || []).includes(t) ? 'cleaning' : 'tasks') + '">' +
    esc(taskName(t) || (t.group ? 'Grupo ' + t.group : 'Tocar para asignar')) +
    (taskName(t) ? repeatBadge(prog, entryKey(t.personId, t.freeName)) : '') + '</button></span></div>').join('');
}
function repeatBannerHTML(prog) {
  const info = repeatInfo(prog);
  const n = new Set([...info.week, ...info.month]).size;
  if (!n) return '';
  return '<div class="rep-banner no-print">⚠ <strong>Se repite:</strong> ' + n +
    (n === 1 ? ' persona' : ' personas') + '.</div>';
}
function sheetHTML(prog, withTasks) {
  const start = parseDate(prog.weekStart) || mondayOf(new Date());
  const fecha = prog.template === 'finde'
    ? addDays(start, 6).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : weekRangeLabel(start).replace('Semana del ', '');
  const presidente = prog.parts.find((p) => /^presidente/i.test(p.title));
  if (!prog.consejeroTask) prog.consejeroTask = { id: uid(), title: 'Consejero de la sala auxiliar', personId: '', group: '', freeName: '' };
  const cons = prog.consejeroTask;
  const consName = taskName(cons);
  let mins = (() => { const p = startTime().split(':'); return (+p[0] || 19) * 60 + (+p[1] || 30); })();
  let body = '';
  let lastSec = '';
  let apertura = null;
  let skipNext = false;
  const presName0 = presidente ? slotName(presidente, 'personId') : '';
  prog.parts.forEach((part, idx) => {
    if (skipNext) { skipNext = false; mins += part.minutes || 0; return; }
    if (prog.template === 'vida' && part.section === 'Tareas técnicas') return;
    if (/^presidente/i.test(part.title)) return;
    if (autoKind(prog, part) === 'estudio-lector') { mins += part.minutes || 0; return; }
    if (part.section !== lastSec) {
      if (lastSec === 'Seamos mejores maestros') body += '<div class="sala-legend">Estudiante / Ayudante</div>';
      lastSec = part.section;
      if (RIBBON[part.section]) {
        body += '<div class="ribbon ' + RIBBON[part.section] + '"><span>' + esc(part.section.toUpperCase()) + '</span></div>';
      }
    }
    const time = fmtClock(mins);
    mins += part.minutes || 0;
    if (part.section === 'Apertura') {
      if (/cancion/.test(normName(part.title)) && /oracion/.test(normName(part.title)))
        apertura = time + '  ' + part.title + (part.minutes ? ' (' + part.minutes + ' mins.)' : '') + (presName0 ? ' · ' + presName0 : '');
      return;
    }
    const isSong = /cancion/i.test(normName(part.title));
    let who = '';
    if (isSalaPart(part)) {
      const firstSala = !body.includes('sala-boxes');
      const enMaestros = part.section === 'Seamos mejores maestros';
      /* El presidente de la sala auxiliar va en línea propia, por fuera
         de la cinta/encabezado de la Lectura, arriba de los cuadros.
         En Seamos mejores maestros no se repite Sala auxiliar ni él. */
      const presLine = firstSala && prog.template === 'vida'
        ? '<div class="sala-pres-line"><span class="sala-pres-label">Presidente de la sala auxiliar:</span>' +
          '<button type="button" class="name-btn sala-pres-btn' + (consName ? '' : ' empty') + (consName && repeatBadge(prog, entryKey(cons.personId, cons.freeName)) ? ' rep' : '') + '" data-consejero="' + prog.id + '">' + esc(consName || 'Tocar para asignar') + (consName ? repeatBadge(prog, entryKey(cons.personId, cons.freeName)) : '') + '</button></div>'
        : '';
      who = '<span class="sala-boxes">' +
        '<span class="sala-box aux-box' + (enMaestros ? ' no-head' : '') + '">' +
        (enMaestros ? '' : '<span class="sala-box-h">Sala auxiliar</span>') +
        pairBtns(prog, part, 'auxPersonId', 'auxAssistantId') + '</span>' +
        '<span class="sala-box main-box' + (enMaestros ? ' no-head' : '') + '">' +
        (enMaestros ? '' : '<span class="sala-box-h">Auditorio principal</span>') +
        pairBtns(prog, part, 'personId', 'assistantId') + '</span></span>';
      body += presLine + '<div class="srow sala-row"><span class="stime">' + time + '</span>' +
        '<span class="stitle sala-title">' + esc(part.title) + (part.minutes ? ' <span class="smins">(' + part.minutes + ' mins.)</span>' : '') +
        (part.note ? '<span class="snote">' + esc(part.note) + '</span>' : '') + '</span>' + who + '</div>';
      return;
    } else if (isPresidentTied(prog, part)) {
      const presName = presidente ? slotName(presidente, 'personId') : '';
      who = '<span class="who aux"></span><span class="who main"><span class="pres-name">' + esc(presName) + '</span></span>';
    } else if (!isSong) {
      if (autoKind(prog, part) === 'estudio-conductor') {
        const lector = prog.parts.find((x) => autoKind(prog, x) === 'estudio-lector');
        who = '<span class="who aux"></span><span class="who main estudio-pair vida-box">Conductor: ' + nameBtn(prog, part, 'personId') +
          (lector ? '<span class="pair-sep">/</span> Lector: ' + nameBtn(prog, lector, 'personId', 'Lector') : '') + '</span>';
      } else {
        who = '<span class="who aux"></span><span class="who main">' + pairBtns(prog, part, 'personId', 'assistantId') + '</span>';
      }
    }
    let rowTitle = autoKind(prog, part) === 'estudio-conductor' ? part.title.replace(/\s*—\s*conductor\s*$/i, '').replace(/\s*\(\d+\s*mins?\.\)\s*$/i, '') : part.title;
    let rowMins = part.minutes;
    const nextPart = prog.parts[idx + 1];
    if (/palabras de conclusion/.test(normName(part.title)) && nextPart && /cancion/.test(normName(nextPart.title)) && /oracion/.test(normName(nextPart.title))) {
      rowTitle = nextPart.title.replace(/ y oración.*$/i, '') + ' · Conclusión y oración';
      rowMins = (part.minutes || 0) + (nextPart.minutes || 0);
      skipNext = true;
    }
    if (part.section === 'Nuestra vida cristiana' || part.section === 'Cierre') who = who.replace('who main', 'who main vida-box');
    body += '<div class="srow' + (part.section === 'Nuestra vida cristiana' || part.section === 'Cierre' ? ' vida-row' : '') + (isSong ? ' song-row' : '') + '"><span class="stime">' + time + '</span>' +
      '<span class="stitle">' + esc(rowTitle) + (rowMins ? ' <span class="smins">(' + rowMins + ' mins.)</span>' : '') +
      (part.note ? '<span class="snote">' + esc(part.note) + '</span>' : '') + '</span>' + who + '</div>';
  });
  const tasksHTML = withTasks && prog.template === 'finde' && ((prog.tasks || []).length || (prog.cleaning || []).length)
    ? '<div class="ribbon ribbon-tareas"><span>TAREAS Y LIMPIEZA</span></div>' + taskRowsHTML(prog)
    : '';
  return '<div class="sheet-wrap"><article class="sheet">' +
    '<div class="sheet-head"><span class="sheet-cong">' + esc(congName()) + '</span>' +
    '<span class="sheet-kind">' + (prog.template === 'finde' ? 'Programa para la reunión de fin de semana' : 'Programa para la reunión de entre semana') + '</span></div>' +
    '<div class="sheet-sub"><span class="sheet-fecha">' + esc(fecha) + (prog.reading ? ' | ' + esc(prog.reading.toUpperCase()) : '') + '</span></div>' +
    '<div class="sheet-sub2"><span class="sheet-pres">Presidente: ' + (presidente ? nameBtn(prog, presidente, 'personId') : '') + '</span>' +
    (apertura ? '<span class="sheet-apertura">' + esc(apertura) + '</span>' : '') + '</div>' +
    repeatBannerHTML(prog) +
    body + tasksHTML + '</article></div>';
}
function monthSheetsHTML(info, mode) {
  return info.weeks.map((start) => {
    const { vida, finde } = monthWeekPrograms(fmtDate(start));
    if (mode === 'vymc') return vida ? sheetHTML(vida) : '<article class="sheet"><p class="empty">Semana del ' + esc(shortWeekLabel(start)) + ' sin cargar todavía.</p></article>';
    if (mode === 'coordinador') return finde ? sheetHTML(finde, true) : '';
    if (!vida) return '<article class="sheet"><p class="empty">Semana del ' + esc(shortWeekLabel(start)) + ' sin cargar todavía.</p></article>';
    return '<div class="meeting-block"><h3 class="meeting-h">Entre semana · ' + esc(shortWeekLabel(start)) + '</h3>' + sheetHTML(vida) + '</div>' +
      (finde ? '<div class="meeting-block finde-block"><h3 class="meeting-h">Fin de semana · ' + esc(shortWeekLabel(start)) + '</h3>' + sheetHTML(finde) + '</div>' : '');
  }).join('');
}
function weekTasksHTML(info) {
  /* Tareas y limpieza de entre semana: las asigna el Coordinador.
     Se muestran aquí para no perder asignaciones ya guardadas. */
  const cards = info.weeks.map((start) => {
    const { vida } = monthWeekPrograms(fmtDate(start));
    if (!vida || !((vida.tasks || []).length || (vida.cleaning || []).length)) return '';
    return '<article class="sheet"><div class="ribbon ribbon-tareas"><span>TAREAS Y LIMPIEZA · ' +
      esc(shortWeekLabel(start).toUpperCase()) + '</span></div>' + taskRowsHTML(vida) + '</article>';
  }).join('');
  return cards ? '<h3 class="section-h">Tareas y limpieza de entre semana</h3>' + cards : '';
}
function roleTasksHTML(key) {
  const list = state.responsibilities[key] || [];
  return '<div class="card"><h3>Tareas</h3>' + list.map((t) =>
    '<div class="task-row"><label class="task-check"><input type="checkbox" data-role-done="' + key + ':' + t.id + '"' + (t.done ? ' checked' : '') + '></label>' +
    '<span class="task-main"><strong>' + esc(t.title) + '</strong>' + (t.detail ? '<small>' + esc(t.detail) + '</small>' : '') +
    (t.week ? '<small>Semana ' + t.week + '</small>' : '<small>Mensual</small>') + '</span>' +
    '<button type="button" class="name-btn' + (taskName(t) ? '' : ' empty') + '" data-role-pick="' + key + ':' + t.id + '">' +
    esc(taskName(t) || 'Asignar') + '</button>' +
    '<button type="button" class="icon-btn" data-role-del="' + key + ':' + t.id + '" aria-label="Borrar tarea">×</button></div>').join('') +
    '<button type="button" class="btn" data-role-add="' + key + '">+ Agregar tarea</button></div>';
}
function groupMembers(g) {
  const lead = (state.groupLeaders || {})[g] || {};
  return state.publishers.filter((p) => String(p.group || '') === String(g || '') &&
    !(p.superintendenteSinBloque && lead.sup && lead.sup.personId === p.id))
    .slice().sort((a, b) => ((a.ordenGrupo || 999) - (b.ordenGrupo || 999)) || a.name.localeCompare(b.name, 'es'));
}
function groupsHTML() {
  const sin = groupMembers('').length;
  return '<div class="card"><h3>Grupos de predicación</h3>' +
    [1,2,3,4,5,6,7].map((g) => '<button type="button" class="group-btn" data-group-open="' + g + '"><span>● Grupo ' + g + '</span><small>' + groupMembers(g).length + ' publicadores ›</small></button>').join('') +
    (sin ? '<button type="button" class="group-btn" data-group-open="0"><span>● Sin grupo</span><small>' + sin + ' publicadores ›</small></button>' : '') + '</div>';
}
function publisherRowHTML(p, num) {
  return '<div class="db-row bloque-row"><span class="bloque-num">' + (num || '') + '.</span>' +
    '<button type="button" class="db-name db-edit-btn bloque-name" data-db-edit="' + p.id + '">' + pubNameHTML(p) + '</button>' +
    (needsVerify(p) ? '<span class="bloque-verify" title="Verificar">⚠</span>' : '') +
    '<button type="button" class="icon-btn bloque-del" data-db-del="' + p.id + '" aria-label="Borrar">×</button></div>' +
    (dbEditId === p.id
      ? '<div class="db-editor db-editor-float" role="dialog" aria-label="Modificar publicador">' +
        '<div class="db-editor-head"><div class="db-window-title"><strong>Modificar</strong><small>' + esc(p.name) + ' · Categoría única</small></div>' +
        '<button type="button" class="db-editor-x" data-db-edit-close aria-label="Cerrar">×</button></div>' +
        '<div class="db-editor-body">' +
        '<label class="field"><span>Nombre</span><input type="text" data-db-name="' + p.id + '" value="' + esc(p.name) + '"></label>' +
        '<div class="field"><span class="field-head"><span>Categoría</span><small>una sola</small></span><div class="cat-float">' +
        DEFAULT_CATEGORIES.map((c) => '<button type="button" class="cat-float-opt' + (!servicioDe(p) && p.category === c ? ' active' : '') +
          '" data-db-catbtn="' + p.id + ':' + esc(c) + '"><span class="cat-float-radio"></span><span class="cat-float-label">' + esc(catLabel(c)) + '</span>' +
          (!servicioDe(p) && p.category === c ? ' <span class="cat-float-check">✓</span>' : '') + '</button>').join('') +
        SERVICIOS.filter((sv) => sv.id).map((sv) => '<button type="button" class="cat-float-opt' + (servicioDe(p) === sv.id ? ' active' : '') +
          '" data-db-servicio="' + p.id + ':' + sv.id + '"><span class="cat-float-radio"></span><span class="cat-float-label">' + esc(sv.label) + '</span>' +
          (servicioDe(p) === sv.id ? ' <span class="cat-float-check">✓</span>' : '') + '</button>').join('') +
        '</div></div>' +
        '<label class="field"><span>Grupo</span><select data-db-group="' + p.id + '"><option value="">—</option>' + [1,2,3,4,5,6,7].map((g) =>
          '<option value="' + g + '"' + (String(p.group) === String(g) ? ' selected' : '') + '>Grupo ' + g + '</option>').join('') + '</select></label>' +
        '<div class="field"><span>Estado</span><div class="estado-lista">' +
        '<label class="puede-opt"><span class="puede-label">Inactivo</span><input type="checkbox" data-db-estado="' + p.id + ':inactivo"' + (p.estado === 'inactivo' ? ' checked' : '') + '></label>' +
        '<label class="puede-opt"><span class="puede-label">Irregular</span><input type="checkbox" data-db-estado="' + p.id + ':irregular"' + (p.estado === 'irregular' ? ' checked' : '') + '></label>' +
        '</div></div>' +
        '<div class="field"><span>¿Qué asignaciones puede hacer?</span>' +
        '<div class="puede-lista">' + ASIGNACIONES_PUEDE.map((g) => {
          const items = g.items.filter(([aid]) => puedeMarcar(p, aid));
          return items.length ? '<div class="puede-grupo">' + esc(g.grupo) + '</div>' + items.map(([aid, label]) =>
            '<label class="puede-opt"><span class="puede-label">' + esc(label) + '</span>' +
            '<input type="checkbox" data-db-puede="' + p.id + ':' + aid + '"' +
            (puedeDar(p, aid) ? ' checked' : '') + '></label>').join('') : '';
        }).join('') + '</div></div>' +
'</div></div>'
      : '');
}
/* Estilos del grupo (2026-12-29, fotos que envió): 1 Verde marfil,
   2 Crema azul, 3 Color vivo (el último, aplicado). Se eligen en la
   tuerca, reemplazan los estilos anteriores del Resumen y solo aplican
   a la página de cada grupo; el Resumen lleva el mismo estilo. */
function grupoEstilo() {
  return ['1', '2', '3'].indexOf(state.uiGrupoEstilo) >= 0 ? state.uiGrupoEstilo : '3';
}
function grupoBloquesHTML(members) {
  const bloques = [
    ['pub', 'Pub.', members.filter((p) => !servicioDe(p))],
    ['aux', 'Pre. Aux.', members.filter((p) => servicioDe(p) === 'pre-aux')],
    ['reg', 'Pre. Reg.', members.filter((p) => servicioDe(p) === 'pre-reg')],
    ['ms', 'Ms.', members.filter((p) => servicioDe(p) === 'ms')],
    ['esp', 'Pre. Especial', members.filter((p) => servicioDe(p) === 'pre-esp')]
  ];
  return bloques.filter((b, i) => i < 3 || b[2].length).map((b) =>
    '<div class="bloque-cinta bloque-' + b[0] + '"><strong>' + b[1] + '</strong></div>' +
    '<div class="card bloque-card bloque-card-' + b[0] + '">' +
    (b[2].length ? b[2].map((p, i) => publisherRowHTML(p, i + 1)).join('') : '<p class="empty bloque-empty">—</p>') +
    '</div>').join('');
}
function resumenGrupoHTML(members, titulo) {
  const datos = [
    ['Pub.', members.length, '#0b7a55'],
    ['Pre. Aux.', members.filter((p) => servicioDe(p) === 'pre-aux').length, '#2563eb'],
    ['Pre. Reg.', members.filter((p) => servicioDe(p) === 'pre-reg').length, '#dc2626'],
    ['Inactivo', members.filter((p) => p.estado === 'inactivo').length, '#64748b'],
    ['Irregular', members.filter((p) => p.estado === 'irregular').length, '#d97706']
  ];
  const head = '<div class="resumen-head"><strong>Resumen del grupo</strong><span>' + esc(titulo) + '</span></div>';
  const body = datos.map((d) =>
    '<div class="resumen-row"><i style="background:' + d[2] + '"></i><span>' + d[0] + '</span><span class="resumen-dots"></span><b>' + d[1] + '</b></div>').join('');
  return '<div class="resumen-grupo resumen-3 grupo-resumen">' + head + body + '</div>';
}
function groupPageHTML(g) {
  const members = groupMembers(g || ''); const lead = state.groupLeaders[g] || {};
  const titulo = g ? 'Grupo ' + g : 'Sin grupo';
  const btn = (t) => '<button type="button" class="name-btn' + (taskName(t) ? '' : ' empty') + '" data-group-leader="' + g + ':' + (t === lead.sup ? 'sup' : 'aux') + '">' + (taskName(t) ? taskNameHTML(t) : 'Tocar para asignar') + '</button>';
  /* Tarjeta alargada (2026-12-29): sin cabecera Programa Congregación/
     Pueblo Nuevo ni botón Secretario; flecha ← y Grupo arriba, imagen de
     las manos abarcando de Grupo a Superintendente/Auxiliar. */
  return '<div class="grupo-estilo grupo-estilo-' + grupoEstilo() + '"><div class="grupo-hero' + (g ? '' : ' grupo-hero-sin') + '"><img src="img/grupo-manos.jpg" alt="" aria-hidden="true">' +
    '<div class="grupo-hero-top"><button type="button" class="grupo-flecha" data-act="group-back" aria-label="Volver">←</button>' +
    '<h2 class="grupo-title grupo-hero-title">' + titulo + '</h2><span id="grupoDotsSlot"></span></div>' +
    (g ? '<div class="grupo-leaders grupo-hero-leaders"><div class="grupo-leader leader-sup"><small>Superintendente</small>' + btn(lead.sup) + '</div>' +
    '<div class="grupo-leader leader-aux"><small>Auxiliar</small>' + btn(lead.aux) + '</div></div>' : '') + '</div>' +
    grupoBloquesHTML(members) +
    resumenGrupoHTML(members, titulo) +
    '<button type="button" class="db-add-open-btn" data-act="db-add-open" data-group="' + (g || '') + '">+ Agregar publicador</button>' +
    (dbAddOpen
      ? '<div class="db-add-float" role="dialog" aria-label="Agregar publicador">' +
        '<div class="db-add-head"><div class="db-window-title"><strong>Agregar publicador</strong><small>' + titulo + ' · Categoría única</small></div>' +
        '<button type="button" class="db-add-x" data-act="db-add-close" aria-label="Cerrar">×</button></div>' +
        '<div class="db-add-body"><label class="field"><span>Nombre</span><input id="dbNewName" type="text" placeholder="Nombre nuevo" value="' + esc(dbNewNameVal) + '"></label>' +
    '<div class="field"><span class="field-head"><span>Categoría</span><small>una sola</small></span><div class="cat-float">' +
    DEFAULT_CATEGORIES.map((c) => '<button type="button" class="cat-float-opt' + (dbNewSel === c ? ' active' : '') +
      '" data-db-newcat="' + esc(c) + '"><span class="cat-float-radio"></span><span class="cat-float-label">' + esc(catLabel(c)) + '</span>' +
      (dbNewSel === c ? ' <span class="cat-float-check">✓</span>' : '') + '</button>').join('') +
    SERVICIOS.filter((sv) => sv.id).map((sv) => '<button type="button" class="cat-float-opt' + (dbNewSel === sv.id ? ' active' : '') +
      '" data-db-newcat="' + sv.id + '"><span class="cat-float-radio"></span><span class="cat-float-label">' + esc(sv.label) + '</span>' +
      (dbNewSel === sv.id ? ' <span class="cat-float-check">✓</span>' : '') + '</button>').join('') +
    '</div></div>' +
    '<div class="field"><span>Estado</span><div class="estado-lista">' +
    '<label class="puede-opt"><span class="puede-label">Inactivo</span><input type="checkbox" data-db-newestado="inactivo"' + (dbNewEstado === 'inactivo' ? ' checked' : '') + '></label>' +
    '<label class="puede-opt"><span class="puede-label">Irregular</span><input type="checkbox" data-db-newestado="irregular"' + (dbNewEstado === 'irregular' ? ' checked' : '') + '></label>' +
    '</div></div>' +
    '<div class="db-window-actions"><button type="button" class="db-add-cancel" data-act="db-add-close">Cancelar</button>' +
    '<button type="button" class="db-add-submit" data-act="db-add" data-group="' + (g || '') + '">Agregar</button></div></div></div>'
      : '') + '</div>';
}

/* Hoja de informes del grupo (2026-12-29): Pub./Pre. Aux./Pre. Reg. arriba de su cinta pastel, sin cinta blanca; Nombre, Participó, Estudios (y Horas en Aux./Reg.) dentro de la cinta. Solo desde los 3 puntos de cada grupo:
   cada grupo con sus informes, sin mezclarse con los demás. Pub. sin Horas; la cinta Pre. Aux. / Pre. Reg.
   lleva «Horas». Sin conteo en la cinta. Resumen del mes separado:
   Pub. participaron/estudios, Aux. horas/estudios, Reg. horas/estudios.
   Se guarda por mes en el teléfono (state.informes, campo n = Notas) y baja en PDF/PNG.
   Notas: columna fina a la derecha, alineada en todos los bloques.
   Línea horizontal de color arriba de Pub./Pre. Aux./Pre. Reg. para separar, también en PDF/PNG. */
const MESES_INF = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
function informeMesKey() {
  if (!/^\d{4}-\d{2}$/.test(uiInformeMes)) {
    const d = new Date();
    uiInformeMes = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }
  return uiInformeMes;
}
function informeMesLabel(key) {
  const m = /^(\d{4})-(\d{2})$/.exec(key || informeMesKey());
  return m ? MESES_INF[+m[2] - 1] + ' ' + m[1] : '';
}
function informeDe(pubId, key) {
  const mes = (state.informes || {})[key || informeMesKey()] || {};
  return mes[pubId] || {};
}
function informeSet(pubId, campo, valor) { informeSetMes(pubId, informeMesKey(), campo, valor); }
function informeSetMes(pubId, key, campo, valor) {
  if (!state.informes || typeof state.informes !== 'object') state.informes = {};
  if (!state.informes[key]) state.informes[key] = {};
  if (!state.informes[key][pubId]) state.informes[key][pubId] = {};
  if (valor === '' || valor === false || valor === null) delete state.informes[key][pubId][campo];
  else state.informes[key][pubId][campo] = valor;
  if (!Object.keys(state.informes[key][pubId]).length) delete state.informes[key][pubId];
  save();
}
function informesBloques(members) {
  return [
    ['pub', 'Pub.', members.filter((p) => !servicioDe(p)), false],
    ['aux', 'Pre. Aux.', members.filter((p) => servicioDe(p) === 'pre-aux'), true],
    ['reg', 'Pre. Reg.', members.filter((p) => servicioDe(p) === 'pre-reg'), true],
    ['ms', 'Ms.', members.filter((p) => servicioDe(p) === 'ms'), true],
    ['esp', 'Pre. Especial', members.filter((p) => servicioDe(p) === 'pre-esp'), true]
  ].filter((b, i) => i < 3 || b[2].length);
}
function informesTotales(members, key) {
  const suma = (lista, campo) => lista.reduce((a, p) => a + (Number(informeDe(p.id, key)[campo]) || 0), 0);
  const part = (lista) => lista.filter((p) => informeDe(p.id, key).p).length;
  const bloques = informesBloques(members);
  const por = {};
  bloques.forEach((b) => { por[b[0]] = { participaron: part(b[2]), estudios: suma(b[2], 'e'), horas: suma(b[2], 'h') }; });
  return por;
}
function informesResumenHTML(members, key) {
  const t = informesTotales(members, key);
  const fila = (label, datos) => '<div class="inf-res-row"><strong>' + label + '</strong><span>' + datos + '</span></div>';
  let h = fila('Pub.', 'Participaron <b>' + t.pub.participaron + '</b> · Estudios <b>' + t.pub.estudios + '</b>') +
    fila('Pre. Aux.', 'Horas <b>' + t.aux.horas + '</b> · Estudios <b>' + t.aux.estudios + '</b>') +
    fila('Pre. Reg.', 'Horas <b>' + t.reg.horas + '</b> · Estudios <b>' + t.reg.estudios + '</b>');
  if (t.ms) h += fila('Ms.', 'Horas <b>' + t.ms.horas + '</b> · Estudios <b>' + t.ms.estudios + '</b>');
  if (t.esp) h += fila('Pre. Especial', 'Horas <b>' + t.esp.horas + '</b> · Estudios <b>' + t.esp.estudios + '</b>');
  return h;
}
/* Historial de informes (2026-12-29): solo desde los 3 puntos de cada
   grupo y solo de ese grupo (uiInformeGrupo); los demás grupos no salen
   ni se mezclan. Una tarjeta por mes de ese grupo, con sus totales y ✓
   al bajar el PDF/PNG (state.informesEnviados). Tocar la fecha abre su
   hoja de ese mes. Sin descripciones de uso. */
function informesMarcarEnviado() {
  const key = informeMesKey();
  if (!state.informesEnviados || typeof state.informesEnviados !== 'object') state.informesEnviados = {};
  if (!state.informesEnviados[key]) state.informesEnviados[key] = {};
  const d = new Date();
  state.informesEnviados[key][uiInformeGrupo] =
    d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  save();
}
function historialHTML() {
  /* Independiente por grupo: solo el grupo abierto (uiInformeGrupo).
     Nunca se recorren ni se muestran los demás grupos. */
  const g = uiInformeGrupo;
  const members = groupMembers(g || '');
  const enviados = state.informesEnviados || {};
  const meses = {};
  Object.keys(state.informes || {}).forEach((k) => {
    if (!/^\d{4}-\d{2}$/.test(k)) return;
    const trabajado = members.some((p) => {
      const inf = informeDe(p.id, k);
      return inf && Object.keys(inf).length;
    });
    if (trabajado) meses[k] = true;
  });
  Object.keys(enviados).forEach((k) => {
    if (!/^\d{4}-\d{2}$/.test(k)) return;
    const env = enviados[k] || {};
    if (env[g] || (g === 0 && env[''])) meses[k] = true;
  });
  const claves = Object.keys(meses).sort().reverse();
  const fecha = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '/' + m[2] + '/' + m[1] : '';
  };
  const tarjetas = claves.map((key) => {
    const env = enviados[key] || {};
    const enviado = env[g] || (g === 0 ? env[''] : '');
    const mesesCortos = ['Ene.','Feb.','Mar.','Abr.','May.','Jun.','Jul.','Ago.','Sep.','Oct.','Nov.','Dic.'];
    const mk = /^(\d{4})-(\d{2})$/.exec(key);
    const titulo = mk ? mesesCortos[+mk[2] - 1] + ' de ' + mk[1] : informeMesLabel(key);
    /* Sin botón verde: la fecha abre la hoja de ese mes, de este grupo. */
    return '<div class="resumen-grupo resumen-3 inf-resumen hist-card"><div class="resumen-head">' +
      '<button type="button" class="hist-fecha" data-hist="' + key + ':' + g + '"><strong>' + titulo + '</strong></button>' +
      '<span>' + (enviado ? 'Enviado ✓ ' + fecha(enviado) : 'Sin enviar') + '</span></div>' +
      informesResumenHTML(members, key) + '</div>';
  });
  /* Estilo de su foto (2026-12-29): cabecera esmeralda oscura, línea
     pequeña «Historial de informes» sin repetir el grupo, «Grupo N» grande en blanco, verso blanco con cita azul,
     ilustración difuminada debajo y tarjeta marfil con borde dorado. */
  return '<div class="hist-foto"><span id="historialDotsSlot"></span><div class="hist-texto">' +
    '<p class="hist-linea">Historial de informes</p>' +
    '<h2 class="hist-grupo">' + (g ? 'Grupo ' + g : 'Sin grupo') + '</h2>' +
    '<p class="hist-verso">«Porque Dios no es un Dios de desorden, sino de paz». <span>1 Corintios 14:33</span></p></div>' +
    '<img src="img/historial-jesus.jpg" alt="" aria-hidden="true"></div>' +
    (tarjetas.length ? tarjetas.join('') : '<div class="card"><p class="empty">—</p></div>');
}
function informesHTML() {
  const g = uiInformeGrupo;
  const members = groupMembers(g || '');
  const lead = state.groupLeaders[g] || {};
  const titulo = g ? 'Grupo ' + g : 'Sin grupo';
  const key = informeMesKey();
  const num = (p, campo) => {
    const v = informeDe(p.id)[campo];
    return '<input type="number" inputmode="numeric" min="0" class="inf-num" data-inf="' + p.id + ':' + campo +
      '" value="' + (v === undefined || v === '' ? '' : esc(v)) + '" aria-label="' + (campo === 'h' ? 'Horas' : 'Estudios') + '">';
  };
  const nota = (p) => '<input type="text" class="inf-nota" data-inf="' + p.id + ':n" value="' +
    esc(informeDe(p.id).n || '') + '" aria-label="Notas">';
  const bloques = informesBloques(members).map((b) => {
    const cols = b[3] ? 'inf-cols-pre' : 'inf-cols-pub';
    const cinta = '<div class="inf-linea inf-linea-' + b[0] + '" aria-hidden="true"></div>' +
      '<div class="inf-bloque-label inf-label-' + b[0] + '"><strong>' + b[1] + '</strong></div>' +
      '<div class="inf-scroll"><div class="inf-ancho">' +
      '<div class="bloque-cinta bloque-' + b[0] + ' inf-cinta ' + cols + '">' +
      '<span class="inf-col-h inf-col-nombre">Nombre</span>' +
      '<span class="inf-col-h">Participó</span><span class="inf-col-h">Estudios</span>' +
      (b[3] ? '<span class="inf-col-h">Horas</span>' : '<span class="inf-col-h"></span>') +
      '<span class="inf-col-h inf-col-notas">Notas</span></div>';
    const filas = b[2].length ? b[2].map((p, i) => {
      return '<div class="inf-row ' + cols + '"><span class="bloque-num">' + (i + 1) + '.</span>' +
        '<span class="inf-name">' + pubNameHTML(p) + '</span>' +
        '<label class="inf-check"><input type="checkbox" data-inf="' + p.id + ':p"' + (informeDe(p.id).p ? ' checked' : '') + ' aria-label="Participó"></label>' +
        num(p, 'e') + (b[3] ? num(p, 'h') : '<span></span>') + nota(p) + '</div>';
    }).join('') : '<p class="empty bloque-empty">—</p>';
    return cinta + '<div class="card bloque-card inf-card inf-card-' + b[0] + '">' + filas + '</div></div></div>';
  }).join('');
  /* Sin botón blanco de grupo: la fecha va ahí a la izquierda; el grupo va
     junto al título sobre la imagen, sin repetir nada. */
  return '<div class="grupo-top inf-top">' +
    '<div class="inf-mes"><button type="button" class="inf-mes-btn" data-act="inf-mes" data-dir="-1" aria-label="Mes anterior">‹</button>' +
    '<strong>' + informeMesLabel(key) + '</strong>' +
    '<button type="button" class="inf-mes-btn" data-act="inf-mes" data-dir="1" aria-label="Mes siguiente">›</button></div></div>' +
    '<div class="inf-foto"><img src="img/informes-predican.jpg" alt="" aria-hidden="true">' +
    '<h2 class="grupo-title inf-foto-title">' + (g ? 'Informes del grupo ' + g : 'Informes · Sin grupo') + '</h2></div>' +
    (g ? '<div class="card grupo-leaders"><div class="grupo-leader leader-sup"><small>Superintendente</small><strong>' +
      esc(taskName(lead.sup) || '—') + '</strong></div>' +
      '<div class="grupo-leader leader-aux"><small>Auxiliar</small><strong>' + esc(taskName(lead.aux) || '—') + '</strong></div></div>' : '') +
    bloques +
    '<div class="resumen-grupo resumen-3 inf-resumen"><div class="resumen-head"><strong>Resumen del mes</strong><span>' +
    informeMesLabel(key) + '</span></div><div id="infResumen">' + informesResumenHTML(members) + '</div></div>' +
    '<div class="actions no-print"><button type="button" class="btn" data-act="inf-pdf">PDF</button>' +
    '<button type="button" class="btn" data-act="inf-png">PNG</button></div>';
}

/* Registro de publicadores S-21 (2026-12-30): en Secretario, no dentro
   de cada grupo. Lista de todos los publicadores; tocar un nombre abre
   su S-21 individual como el formato original, interactivo. Los meses
   salen de los informes ya registrados (state.informes) y editar en el
   S-21 guarda de vuelta en esos informes. Datos propios del S-21
   (fechas, ungido, marcas, precursor auxiliar por mes) en state.s21. */
const S21_MESES = [[9,'Septiembre'],[10,'Octubre'],[11,'Noviembre'],[12,'Diciembre'],[1,'Enero'],[2,'Febrero'],[3,'Marzo'],[4,'Abril'],[5,'Mayo'],[6,'Junio'],[7,'Julio'],[8,'Agosto']];
function s21AnioActual() { const d = new Date(); return d.getMonth() + 1 >= 9 ? d.getFullYear() : d.getFullYear() - 1; }
function s21Anio() { if (!uiS21Anio) uiS21Anio = s21AnioActual(); return uiS21Anio; }
function s21MesKey(anio, mes) { return (mes >= 9 ? anio : anio + 1) + '-' + String(mes).padStart(2, '0'); }
function s21Datos(pubId) {
  if (!state.s21 || typeof state.s21 !== 'object' || Array.isArray(state.s21)) state.s21 = {};
  if (!state.s21[pubId] || typeof state.s21[pubId] !== 'object') state.s21[pubId] = {};
  const d = state.s21[pubId];
  if (!d.marcas || typeof d.marcas !== 'object') d.marcas = {};
  if (!d.aux || typeof d.aux !== 'object') d.aux = {};
  return d;
}
function s21Marca(pub, id) {
  const d = s21Datos(pub.id);
  if (d.marcas[id] !== undefined) return !!d.marcas[id];
  if (id === 'anciano') return pub.category === 'Ancianos';
  if (id === 'siervo') return pub.category === 'Siervos ministeriales';
  if (id === 'pre-reg') return servicioDe(pub) === 'pre-reg';
  if (id === 'pre-esp') return servicioDe(pub) === 'pre-esp';
  if (id === 'ms') return servicioDe(pub) === 'ms';
  return false;
}
function s21Aux(pub, key) {
  const d = s21Datos(pub.id);
  if (d.aux[key] !== undefined) return !!d.aux[key];
  return servicioDe(pub) === 'pre-aux';
}
function s21Filas(pub, anio) {
  return S21_MESES.map(([mes, nombre]) => {
    const key = s21MesKey(anio, mes);
    const inf = informeDe(pub.id, key);
    return { mes, nombre, key, p: !!inf.p, e: inf.e === undefined ? '' : inf.e,
      h: inf.h === undefined ? '' : inf.h, n: inf.n || '', aux: s21Aux(pub, key) };
  });
}
function s21TotalHoras(pub, anio) {
  return s21Filas(pub, anio).reduce((a, f) => a + (Number(f.h) || 0), 0);
}
function s21ResumenMes() {
  const d = new Date();
  const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  let participaron = 0, cursos = 0, horas = 0;
  state.publishers.forEach((p) => {
    const inf = informeDe(p.id, key);
    if (inf.p) participaron++;
    cursos += Number(inf.e) || 0;
    horas += Number(inf.h) || 0;
  });
  return { key, label: informeMesLabel(key), participaron, cursos, horas };
}
function s21ListaHTML() {
  const r = s21ResumenMes();
  const q = normName(s21Query || '');
  const lista = state.publishers.slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'es'))
    .filter((p) => !q || normName(p.name).includes(q));
  const filas = lista.map((p) => {
    const cat = servicioLabel(p) || catTag(p).label;
    const grupo = p.group ? 'Grupo ' + p.group : 'Sin grupo';
    return '<button type="button" class="s21-row" data-s21-open="' + esc(p.id) + '">' +
      '<span class="s21-row-name">' + pubNameHTML(p) + '</span>' +
      '<span class="s21-row-sub">' + esc(cat) + ' · ' + esc(grupo) + '</span>' +
      '<span class="s21-row-chev" aria-hidden="true">›</span></button>';
  }).join('');
  return '<div class="s21-top"><button type="button" class="s21-back" data-act="s21-back" aria-label="Volver">←</button>' +
    '<h2 class="view-title s21-title">Registro de publicadores (S-21)</h2></div>' +
    '<div class="resumen-grupo resumen-3 inf-resumen s21-resumen"><div class="resumen-head"><strong>Resumen del mes</strong><span>' + esc(r.label) + '</span></div>' +
    '<div class="inf-res-row"><strong>Participaron</strong><span><b>' + r.participaron + '</b></span></div>' +
    '<div class="inf-res-row"><strong>Cursos bíblicos</strong><span><b>' + r.cursos + '</b></span></div>' +
    '<div class="inf-res-row"><strong>Horas</strong><span><b>' + r.horas + '</b></span></div></div>' +
    '<div class="s21-todos"><div class="s21-anio s21-anio-lista"><button type="button" class="inf-mes-btn" data-act="s21-anio" data-dir="-1" aria-label="Año de servicio anterior">‹</button>' +
    '<strong>Año de servicio ' + s21Anio() + '–' + (s21Anio() + 1) + '</strong>' +
    '<button type="button" class="inf-mes-btn" data-act="s21-anio" data-dir="1" aria-label="Año de servicio siguiente">›</button></div>' +
    '<button type="button" class="btn btn-primary s21-todos-btn" id="s21TodosBtn" data-act="s21-todos-pdf">Descargar todos los S-21 (PDF)</button></div>' +
    '<input id="s21Search" type="search" placeholder="Buscar por nombre" value="' + esc(s21Query) + '" aria-label="Buscar por nombre">' +
    '<div class="card s21-list">' + (filas || '<p class="empty">—</p>') + '</div>';
}
function s21Check(id, label, checked, attr) {
  return '<label class="s21-check"><input type="checkbox" ' + attr + '="' + esc(id) + '"' +
    (checked ? ' checked' : '') + '> ' + esc(label) + '</label>';
}
function s21HTML() {
  if (uiS21 === 'lista') return s21ListaHTML();
  const pub = state.publishers.find((p) => p.id === uiS21);
  if (!pub) return s21ListaHTML();
  const d = s21Datos(pub.id);
  const anio = s21Anio();
  const hoy = new Date();
  const keyHoy = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0');
  const filas = s21Filas(pub, anio).map((f) =>
    '<tr' + (f.key === keyHoy ? ' class="s21-mes-actual"' : '') + '><td class="s21-mes">' + f.nombre + '</td>' +
    '<td class="s21-c"><input type="checkbox" data-s21-inf="' + f.key + ':p"' + (f.p ? ' checked' : '') + ' aria-label="Participación en el ministerio"></td>' +
    '<td><input type="number" inputmode="numeric" min="0" class="s21-num" data-s21-inf="' + f.key + ':e" value="' + esc(f.e) + '" aria-label="Cursos bíblicos"></td>' +
    '<td class="s21-c"><input type="checkbox" data-s21-aux="' + f.key + '"' + (f.aux ? ' checked' : '') + ' aria-label="Precursor auxiliar"></td>' +
    '<td><input type="number" inputmode="numeric" min="0" class="s21-num" data-s21-inf="' + f.key + ':h" value="' + esc(f.h) + '" aria-label="Horas"></td>' +
    '<td><input type="text" class="s21-nota" data-s21-inf="' + f.key + ':n" value="' + esc(f.n) + '" aria-label="Notas"></td></tr>'
  ).join('');
  return '<div class="s21-top"><button type="button" class="s21-back" data-act="s21-back" aria-label="Volver">←</button>' +
    '<div class="s21-anio"><button type="button" class="inf-mes-btn" data-act="s21-anio" data-dir="-1" aria-label="Año de servicio anterior">‹</button>' +
    '<strong>Año de servicio ' + anio + '–' + (anio + 1) + '</strong>' +
    '<button type="button" class="inf-mes-btn" data-act="s21-anio" data-dir="1" aria-label="Año de servicio siguiente">›</button></div></div>' +
    '<div class="s21-sheet">' +
    '<h2 class="s21-sheet-title">REGISTRO DE PUBLICADOR DE LA CONGREGACIÓN</h2>' +
    '<div class="s21-head-grid"><div class="s21-head-izq">' +
    '<label class="s21-field"><strong>Nombre:</strong><input type="text" class="s21-input" value="' + esc(pub.name) + '" readonly></label>' +
    '<label class="s21-field"><strong>Fecha de nacimiento:</strong><input type="date" class="s21-input" data-s21-dato="nacimiento" value="' + esc(d.nacimiento || '') + '"></label>' +
    '<label class="s21-field"><strong>Fecha de bautismo:</strong><input type="date" class="s21-input" data-s21-dato="bautismo" value="' + esc(d.bautismo || '') + '"></label>' +
    '</div><div class="s21-head-der">' +
    '<div class="s21-check-row">' + s21Check('hombre', 'Hombre', pub.sex === 'hombre', 'data-s21-sexo') + s21Check('mujer', 'Mujer', pub.sex === 'mujer', 'data-s21-sexo') + '</div>' +
    '<div class="s21-check-row">' + s21Check('otras', 'Otras ovejas', !d.ungido, 'data-s21-ungido') + s21Check('ungido', 'Ungido', !!d.ungido, 'data-s21-ungido') + '</div>' +
    '</div></div>' +
    '<div class="s21-marcas">' +
    s21Check('anciano', 'Anciano', s21Marca(pub, 'anciano'), 'data-s21-marca') +
    s21Check('siervo', 'Siervo ministerial', s21Marca(pub, 'siervo'), 'data-s21-marca') +
    s21Check('pre-reg', 'Precursor regular', s21Marca(pub, 'pre-reg'), 'data-s21-marca') +
    s21Check('pre-esp', 'Precursor especial', s21Marca(pub, 'pre-esp'), 'data-s21-marca') +
    s21Check('ms', 'Misionero que sirve en el campo', s21Marca(pub, 'ms'), 'data-s21-marca') +
    '</div>' +
    '<div class="s21-scroll"><table class="s21-table"><thead><tr>' +
    '<th>Año de servicio</th><th>Participación en el ministerio</th><th>Cursos bíblicos</th>' +
    '<th>Precursor auxiliar</th><th>Horas<br><span class="s21-th-sub">(Si es precursor o misionero que sirve en el campo)</span></th><th>Notas</th>' +
    '</tr></thead><tbody>' + filas +
    '<tr class="s21-total-row"><td colspan="4" class="s21-total-label">Total</td>' +
    '<td class="s21-total" id="s21Total">' + s21TotalHoras(pub, anio) + '</td><td></td></tr>' +
    '</tbody></table></div>' +
    '<p class="s21-pie">S-21-S&nbsp;&nbsp;11/23</p></div>';
}
function s21FechaCanvas(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
  return m ? m[3] + '/' + m[2] + '/' + m[1] : (v || '');
}
function s21Draw(ctx, pub, anio, oy, compact) {
  /* Dibuja un S-21 como el original en (0, oy). compact=true es la
     mitad de hoja del S-21_s-Mlt oficial (dos por hoja); si no, la
     hoja completa de un solo S-21. */
  const M = compact
    ? { title: 34, titleY: 44, field: 25, nombreY: 88, nacY: 126, bauY: 164, nombreX: 178, nacX: 368, bauX: 348,
        check1: 790, check2: 1010, check3: 790, check4: 1052, box: 20, marca: 21, marcasY: 202, msY: 234,
        tableY: 256, headH: 86, rowH: 36, head: 19, headY: 32, headLH: 20, horasY: 28, sub: 16, subY: 46, subLH: 16,
        notasY: 50, mes: 23, mesY: 25, casilla: 22, num: 23, nota: 20, total: 25, pie: 848 }
    : { title: 42, titleY: 84, field: 32, nombreY: 160, nacY: 218, bauY: 276, nombreX: 210, nacX: 430, bauX: 400,
        check1: 800, check2: 1030, check3: 800, check4: 1080, box: 26, marca: 26, marcasY: 340, msY: 392,
        tableY: 440, headH: 142, rowH: 62, head: 23, headY: 54, headLH: 29, horasY: 38, sub: 21, subY: 68, subLH: 23,
        notasY: 76, mes: 30, mesY: 42, casilla: 30, num: 30, nota: 26, total: 32, pie: 1510 };
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, oy, 1240, compact ? 877 : 1560);
  ctx.fillStyle = '#000000'; ctx.strokeStyle = '#000000';
  const font = (px, bold) => { ctx.font = (bold ? 'bold ' : '') + px + 'px Arial, sans-serif'; };
  const check = (x, y, label, on, px) => {
    ctx.lineWidth = 2; ctx.strokeRect(x, oy + y - M.box + 4, M.box, M.box);
    if (on) { font(M.box, true); ctx.textAlign = 'center'; ctx.fillText('✓', x + M.box / 2, oy + y + 2); ctx.textAlign = 'left'; }
    font(px || M.field - 2, true); ctx.fillText(label, x + M.box + 12, oy + y);
    return x + M.box + 12 + ctx.measureText(label).width;
  };
  if (!pub) return;
  const d = s21Datos(pub.id);
  ctx.textAlign = 'center'; font(M.title, true);
  ctx.fillText('REGISTRO DE PUBLICADOR DE LA CONGREGACIÓN', 620, oy + M.titleY);
  ctx.textAlign = 'left';
  font(M.field, true); ctx.fillText('Nombre:', 50, oy + M.nombreY);
  let nombrePx = M.field; font(nombrePx, false);
  while (nombrePx > 16 && ctx.measureText(pub.name).width > 770 - M.nombreX) { nombrePx -= 2; font(nombrePx, false); }
  ctx.fillText(pub.name, M.nombreX, oy + M.nombreY);
  font(M.field, true); ctx.fillText('Fecha de nacimiento:', 50, oy + M.nacY);
  font(M.field, false); ctx.fillText(s21FechaCanvas(d.nacimiento), M.nacX, oy + M.nacY);
  font(M.field, true); ctx.fillText('Fecha de bautismo:', 50, oy + M.bauY);
  font(M.field, false); ctx.fillText(s21FechaCanvas(d.bautismo), M.bauX, oy + M.bauY);
  check(M.check1, M.nacY, 'Hombre', pub.sex === 'hombre');
  check(M.check2, M.nacY, 'Mujer', pub.sex === 'mujer');
  check(M.check3, M.bauY, 'Otras ovejas', !d.ungido);
  check(M.check4, M.bauY, 'Ungido', !!d.ungido);
  let x = 50;
  x = check(x, M.marcasY, 'Anciano', s21Marca(pub, 'anciano'), M.marca) + 22;
  x = check(x, M.marcasY, 'Siervo ministerial', s21Marca(pub, 'siervo'), M.marca) + 22;
  x = check(x, M.marcasY, 'Precursor regular', s21Marca(pub, 'pre-reg'), M.marca) + 22;
  x = check(x, M.marcasY, 'Precursor especial', s21Marca(pub, 'pre-esp'), M.marca) + 22;
  check(50, M.msY, 'Misionero que sirve en el campo', s21Marca(pub, 'ms'), M.marca);
  const cols = [50, 245, 415, 550, 710, 900, 1190];
  const heads = ['Año de servicio', 'Participación en el ministerio', 'Cursos bíblicos', 'Precursor auxiliar', 'Horas', 'Notas'];
  const wrap = (txt, cx, y, maxW, px, bold, lh) => {
    font(px, bold);
    const words = String(txt).split(' '); const lines = []; let line = '';
    words.forEach((w) => {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    ctx.textAlign = 'center';
    lines.forEach((l, i) => ctx.fillText(l, cx, oy + y + i * lh));
    ctx.textAlign = 'left';
    return lines.length;
  };
  let y = M.tableY;
  ctx.lineWidth = 3; ctx.strokeRect(50, oy + y, 1140, M.headH);
  ctx.lineWidth = 1.5;
  cols.slice(1, -1).forEach((cx) => { ctx.beginPath(); ctx.moveTo(cx, oy + y); ctx.lineTo(cx, oy + y + M.headH); ctx.stroke(); });
  heads.forEach((h, i) => {
    const cx = (cols[i] + cols[i + 1]) / 2;
    if (i === 4) {
      font(M.head + 7, true); ctx.textAlign = 'center'; ctx.fillText('Horas', cx, oy + y + M.horasY); ctx.textAlign = 'left';
      wrap('(Si es precursor o misionero que sirve en el campo)', cx, y + M.subY, cols[i + 1] - cols[i] - 14, M.sub, false, M.subLH);
    } else if (i === 5) {
      font(M.head + 7, true); ctx.textAlign = 'center'; ctx.fillText(h, cx, oy + y + M.notasY); ctx.textAlign = 'left';
    } else wrap(h, cx, y + M.headY, cols[i + 1] - cols[i] - 14, M.head, true, M.headLH);
  });
  y += M.headH;
  s21Filas(pub, anio).forEach((f) => {
    ctx.lineWidth = 1.5; ctx.strokeRect(50, oy + y, 1140, M.rowH);
    cols.slice(1, -1).forEach((cx) => { ctx.beginPath(); ctx.moveTo(cx, oy + y); ctx.lineTo(cx, oy + y + M.rowH); ctx.stroke(); });
    font(M.mes, false); ctx.fillText(f.nombre, 62, oy + y + M.mesY);
    const casilla = (i, on) => {
      const cx = (cols[i] + cols[i + 1]) / 2;
      ctx.lineWidth = 2; ctx.strokeRect(cx - M.casilla / 2, oy + y + (M.rowH - M.casilla) / 2, M.casilla, M.casilla);
      if (on) { font(M.casilla, true); ctx.textAlign = 'center'; ctx.fillText('✓', cx, oy + y + M.mesY); ctx.textAlign = 'left'; }
    };
    casilla(1, f.p);
    casilla(3, f.aux);
    font(M.num, false); ctx.textAlign = 'center';
    if (f.e !== '') ctx.fillText(String(f.e), (cols[2] + cols[3]) / 2, oy + y + M.mesY);
    if (f.h !== '') ctx.fillText(String(f.h), (cols[4] + cols[5]) / 2, oy + y + M.mesY);
    ctx.textAlign = 'left';
    if (f.n) {
      font(M.nota, false);
      let nota = f.n;
      while (nota && ctx.measureText(nota).width > cols[6] - cols[5] - 20) nota = nota.slice(0, -1);
      ctx.fillText(nota, cols[5] + 12, oy + y + M.mesY);
    }
    y += M.rowH;
  });
  font(M.total, true); ctx.textAlign = 'right'; ctx.fillText('Total', cols[4] - 16, oy + y + M.mesY + 2); ctx.textAlign = 'left';
  ctx.lineWidth = 2.5; ctx.strokeRect(cols[4], oy + y, cols[6] - cols[4], M.rowH);
  ctx.beginPath(); ctx.moveTo(cols[5], oy + y); ctx.lineTo(cols[5], oy + y + M.rowH); ctx.stroke();
  font(M.total, true); ctx.textAlign = 'center';
  ctx.fillText(String(s21TotalHoras(pub, anio)), (cols[4] + cols[5]) / 2, oy + y + M.mesY + 2);
  ctx.textAlign = 'left';
  font(compact ? 20 : 24, false); ctx.fillText('S-21-S  11/23', 50, oy + M.pie);
}
function s21Canvas() {
  const pub = state.publishers.find((p) => p.id === uiS21);
  const canvas = document.createElement('canvas');
  canvas.width = 1240; canvas.height = 1560;
  s21Draw(canvas.getContext('2d'), pub, s21Anio(), 0, false);
  return canvas;
}
let s21Generando = false;
async function s21TodosPDF() {
  /* Todos los S-21 en un solo PDF, dos por hoja como el S-21_s-Mlt
     oficial, descarga directa. Un solo canvas reutilizado por página
     y una pausa entre páginas para no trabar el teléfono. */
  if (s21Generando) return;
  const lista = state.publishers.slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));
  if (!lista.length) return;
  s21Generando = true;
  const btn = document.getElementById('s21TodosBtn');
  const btnTxt = btn ? btn.textContent : '';
  const anio = s21Anio();
  const paginas = Math.ceil(lista.length / 2);
  const canvas = document.createElement('canvas');
  canvas.width = 1240; canvas.height = 1754; /* A4 */
  const ctx = canvas.getContext('2d');
  const imagenes = [];
  try {
    for (let pg = 0; pg < paginas; pg++) {
      if (btn) { btn.disabled = true; btn.textContent = 'Generando… ' + (pg + 1) + ' de ' + paginas; }
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      s21Draw(ctx, lista[pg * 2], anio, 0, true);
      if (lista[pg * 2 + 1]) s21Draw(ctx, lista[pg * 2 + 1], anio, 877, true);
      /* Línea de recorte a la mitad, como el S-21_s-Mlt oficial. */
      ctx.strokeStyle = '#888888'; ctx.lineWidth = 1.5;
      ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(24, 877); ctx.lineTo(1216, 877); ctx.stroke();
      ctx.setLineDash([]);
      const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.88));
      imagenes.push(new Uint8Array(await blob.arrayBuffer()));
      await new Promise((res) => setTimeout(res, 0));
    }
    const enc = new TextEncoder();
    const chunks = []; let len = 0; const offsets = [];
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
    const obj = (n, body) => { offsets[n] = len; push(n + ' 0 obj\n'); if (typeof body === 'function') body(); else push(body); push('\nendobj\n'); };
    const kids = imagenes.map((_, i) => (3 + i * 3) + ' 0 R').join(' ');
    push('%PDF-1.4\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + kids + '] /Count ' + paginas + ' >>');
    imagenes.forEach((bytes, i) => {
      const pageN = 3 + i * 3, contN = pageN + 1, imgN = pageN + 2;
      obj(pageN, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ' + imgN + ' 0 R >> >> /Contents ' + contN + ' 0 R >>');
      const stream = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
      obj(contN, '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
      obj(imgN, () => {
        push('<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height +
          ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n');
        push(bytes); push('\nendstream');
      });
    });
    const total = 2 + paginas * 3;
    const xrefAt = len;
    push('xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n');
    for (let n = 1; n <= total; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
    push('trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/pdf' }));
    a.download = 's21-todos-' + anio + '.pdf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } finally {
    s21Generando = false;
    if (btn) { btn.disabled = false; btn.textContent = btnTxt; }
  }
}
function s21Archivo(ext) {
  const pub = state.publishers.find((p) => p.id === uiS21);
  const nombre = pub ? normName(pub.name).replace(/\s+/g, '-') : 'publicador';
  return 's21-' + nombre + '-' + s21Anio() + '.' + ext;
}
function s21PNG() {
  const a = document.createElement('a');
  a.href = s21Canvas().toDataURL('image/png');
  a.download = s21Archivo('png');
  a.click();
}
function s21PDF() {
  const canvas = s21Canvas();
  const data = canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
  const bin = atob(data); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const enc = new TextEncoder();
  const chunks = []; let len = 0; const offsets = [];
  const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
  const obj = (n, body) => { offsets[n] = len; push(n + ' 0 obj\n'); if (typeof body === 'function') body(); else push(body); push('\nendobj\n'); };
  push('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  const pw = 612, ph = Math.round(612 * canvas.height / canvas.width);
  obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
  const stream = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
  obj(4, '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
  obj(5, () => {
    push('<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n');
    push(bytes); push('\nendstream');
  });
  const xrefAt = len;
  push('xref\n0 6\n0000000000 65535 f \n');
  for (let n = 1; n < 6; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
  push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/pdf' }));
  a.download = s21Archivo('pdf');
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function s21Compartir() {
  const pub = state.publishers.find((p) => p.id === uiS21);
  const titulo = 'Registro de publicador (S-21)' + (pub ? ' · ' + pub.name : '');
  try {
    const canvas = s21Canvas();
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    if (blob && navigator.share && navigator.canShare) {
      const file = new File([blob], s21Archivo('png'), { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: titulo }); return; }
    }
    if (navigator.share) { await navigator.share({ title: titulo }); return; }
    throw new Error('sin compartir');
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    s21PNG();
  }
}

async function informesCanvas() {
  const g = uiInformeGrupo;
  const members = groupMembers(g || '');
  const lead = state.groupLeaders[g] || {};
  const titulo = g ? 'Grupo ' + g : 'Sin grupo';
  const bloques = informesBloques(members);
  const W = 1240, M = 44, inner = W - M * 2;
  const rowH = 42, cintaH = 40;
  const filas = bloques.reduce((a, b) => a + Math.max(b[2].length, 1), 0);
  const labelH = 34;
  const lineaH = 12;
  const H = 300 + bloques.length * (lineaH + labelH + cintaH + 14) + filas * rowH + 260;
  const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  ctx.fillStyle = '#f4f6f1'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff'; rr(18, 18, W - 36, H - 36, 16); ctx.fill();
  /* Foto de fondo como marca de agua en toda la hoja, suave para que el
     texto se lea bien; si la foto no carga, la hoja sale como antes. */
  const fotoMarca = await new Promise((res) => {
    const im = new Image(); let listo = false;
    const fin = (v) => { if (!listo) { listo = true; res(v); } };
    im.onload = () => fin(im); im.onerror = () => fin(null);
    setTimeout(() => fin(null), 2500);
    im.src = 'img/informes-predican.jpg';
  });
  if (fotoMarca && fotoMarca.width) {
    ctx.save(); rr(18, 18, W - 36, H - 36, 16); ctx.clip();
    const escFoto = Math.max((W - 36) / fotoMarca.width, (H - 36) / fotoMarca.height);
    const fotoW = fotoMarca.width * escFoto, fotoH = fotoMarca.height * escFoto;
    ctx.globalAlpha = 0.22;
    ctx.drawImage(fotoMarca, (W - fotoW) / 2, (H - fotoH) / 2, fotoW, fotoH);
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(18, 18, W - 36, H - 36); ctx.restore();
  }
  ctx.strokeStyle = '#d9e2d5'; ctx.lineWidth = 2; rr(18, 18, W - 36, H - 36, 16); ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0e4d3a'; ctx.font = 'bold 40px sans-serif';
  ctx.fillText(g ? 'Informes del grupo ' + g : 'Informes · Sin grupo', M, 66);
  ctx.textAlign = 'right'; ctx.font = 'bold 30px sans-serif';
  ctx.fillText(informeMesLabel(), W - M, 66); ctx.textAlign = 'left';
  ctx.fillStyle = '#5a665e'; ctx.font = 'bold 28px sans-serif';
  ctx.fillText(congName(), M, 112);
  ctx.font = 'bold 25px sans-serif'; ctx.fillStyle = '#3565a8';
  ctx.fillText('Superintendente: ', M, 158);
  const supW = ctx.measureText('Superintendente: ').width;
  ctx.font = '25px sans-serif'; ctx.fillStyle = '#24302a';
  ctx.fillText(taskName(lead.sup) || '—', M + supW, 158);
  ctx.font = 'bold 25px sans-serif'; ctx.fillStyle = '#3565a8';
  ctx.fillText('Auxiliar: ', M + inner / 2, 158);
  const auxW = ctx.measureText('Auxiliar: ').width;
  ctx.font = '25px sans-serif'; ctx.fillStyle = '#24302a';
  ctx.fillText(taskName(lead.aux) || '—', M + inner / 2 + auxW, 158);
  const pastel = { pub: ['#e4efe7', '#0e4d3a'], aux: ['#e2ebfa', '#274b7a'], reg: ['#f8e4e4', '#7a2e2e'], ms: ['#efe8f7', '#4b3570'], esp: ['#fdf1da', '#7a5a1e'] };
  const lineaColor = { pub: '#7fb8a4', aux: '#93b1d8', reg: '#d89a9a', ms: '#b3a1d1', esp: '#d9bd7f' };
  const xPart = W - M - 570, xEst = W - M - 420, xHor = W - M - 290, xNotas = W - M - 185;
  let y = 196;
  bloques.forEach((b) => {
    const c = pastel[b[0]] || pastel.pub;
    ctx.fillStyle = lineaColor[b[0]] || lineaColor.pub;
    rr(M, y + 5, inner, 2, 1); ctx.fill();
    y += lineaH;
    ctx.fillStyle = c[1]; ctx.font = 'bold 29px sans-serif';
    ctx.fillText(b[1], M + 4, y + labelH / 2 + 1);
    y += labelH;
    ctx.fillStyle = c[0]; rr(M, y, inner, cintaH, 12); ctx.fill();
    ctx.fillStyle = c[1]; ctx.font = 'bold 21px sans-serif';
    ctx.fillText('Nombre', M + 66, y + cintaH / 2 + 1);
    ctx.textAlign = 'center';
    ctx.fillText('Participó', xPart, y + cintaH / 2 + 1);
    ctx.fillText('Estudios', xEst, y + cintaH / 2 + 1);
    if (b[3]) ctx.fillText('Horas', xHor, y + cintaH / 2 + 1);
    ctx.fillText('Notas', xNotas + 85, y + cintaH / 2 + 1);
    ctx.textAlign = 'left';
    y += cintaH + 8;
    if (!b[2].length) {
      ctx.fillStyle = '#8a948a'; ctx.font = '25px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('—', W / 2, y + rowH / 2); ctx.textAlign = 'left'; y += rowH;
    }
    b[2].forEach((p, i) => {
      const inf = informeDe(p.id);
      ctx.fillStyle = '#0e4d3a'; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'right';
      ctx.fillText((i + 1) + '.', M + 48, y + rowH / 2); ctx.textAlign = 'left';
      ctx.fillStyle = servicioDe(p) === 'pre-reg' ? '#b3261e' : '#24302a';
      ctx.font = (servicioDe(p) === 'pre-reg' ? 'bold ' : '') + '27px sans-serif';
      let nombreTxt = p.name;
      while (nombreTxt.length > 4 && ctx.measureText(nombreTxt).width > xPart - M - 96) nombreTxt = nombreTxt.slice(0, -2);
      if (nombreTxt !== p.name) nombreTxt = nombreTxt.trimEnd() + '…';
      ctx.fillText(nombreTxt, M + 66, y + rowH / 2);
      ctx.strokeStyle = '#0e4d3a'; ctx.lineWidth = 2.5;
      rr(xPart - 17, y + rowH / 2 - 17, 34, 34, 8);
      if (inf.p) { ctx.fillStyle = '#0e7a55'; ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(xPart - 9, y + rowH / 2); ctx.lineTo(xPart - 2, y + rowH / 2 + 8); ctx.lineTo(xPart + 11, y + rowH / 2 - 9); ctx.stroke(); }
      else ctx.stroke();
      ctx.fillStyle = '#24302a'; ctx.font = '27px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(inf.e === undefined || inf.e === '' ? '—' : String(inf.e), xEst, y + rowH / 2);
      if (b[3]) { ctx.font = 'bold 27px sans-serif'; ctx.fillText(inf.h === undefined || inf.h === '' ? '—' : String(inf.h), xHor, y + rowH / 2); }
      ctx.textAlign = 'left';
      if (inf.n) { ctx.fillStyle = '#24302a'; ctx.font = '22px sans-serif';
        let notaTxt = String(inf.n);
        while (notaTxt.length > 3 && ctx.measureText(notaTxt).width > 172) notaTxt = notaTxt.slice(0, -2);
        if (notaTxt !== String(inf.n)) notaTxt = notaTxt.trimEnd() + '…';
        ctx.fillText(notaTxt, xNotas, y + rowH / 2); }
      if (i < b[2].length - 1) { ctx.strokeStyle = lineaColor[b[0]] || lineaColor.pub; ctx.globalAlpha = .55; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(M, y + rowH); ctx.lineTo(W - M, y + rowH); ctx.stroke(); ctx.globalAlpha = 1; }
      y += rowH;
    });
    y += 6;
  });
  const t = informesTotales(members);
  y += 10;
  ctx.fillStyle = '#fffaf0'; rr(M, y, inner, 196, 14); ctx.fill();
  ctx.strokeStyle = '#e7dcc0'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#c9a227'; ctx.fillRect(M, y, inner, 5);
  ctx.fillStyle = '#7a5a1e'; ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Resumen del mes', M + 20, y + 34);
  ctx.fillStyle = '#24302a'; ctx.font = '27px sans-serif';
  ctx.fillText('Pub.   Participaron ' + t.pub.participaron + ' · Estudios ' + t.pub.estudios, M + 20, y + 82);
  ctx.fillText('Pre. Aux.   Horas ' + t.aux.horas + ' · Estudios ' + t.aux.estudios, M + 20, y + 126);
  ctx.fillText('Pre. Reg.   Horas ' + t.reg.horas + ' · Estudios ' + t.reg.estudios, M + 20, y + 170);
  return canvas;
}
function informesNombreArchivo(ext) {
  return 'informes-grupo-' + (uiInformeGrupo || 'sin-grupo') + '-' + informeMesKey() + '.' + ext;
}
async function informesPNG() {
  informesMarcarEnviado();
  const a = document.createElement('a');
  a.href = (await informesCanvas()).toDataURL('image/png');
  a.download = informesNombreArchivo('png');
  a.click();
}
async function informesPDF() {
  informesMarcarEnviado();
  const canvas = await informesCanvas();
  const data = canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
  const bin = atob(data); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const enc = new TextEncoder();
  const chunks = []; let len = 0; const offsets = [];
  const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
  const obj = (n, body) => { offsets[n] = len; push(n + ' 0 obj\n'); if (typeof body === 'function') body(); else push(body); push('\nendobj\n'); };
  push('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  const pw = 612, ph = Math.round(612 * canvas.height / canvas.width);
  obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
  const stream = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
  obj(4, '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
  obj(5, () => {
    push('<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n');
    push(bytes); push('\nendstream');
  });
  const xrefAt = len;
  push('xref\n0 6\n0000000000 65535 f \n');
  for (let n = 1; n < 6; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
  push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/pdf' }));
  a.download = informesNombreArchivo('pdf');
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function mechanicalHTML() {
  return '<div class="card"><h3>Tareas mecánicas de la congregación</h3>' +
    state.mechanicalTasks.map((t) => '<div class="task-row"><span class="task-main"><strong>' + esc(t.title) + '</strong>' + (t.detail ? '<small>' + esc(t.detail) + '</small>' : '<small>Responsabilidades: por agregar</small>') + '</span>' +
    '<button type="button" class="name-btn' + (taskName(t) ? '' : ' empty') + '" data-mech-pick="' + t.id + '">' + esc(taskName(t) || 'Asignar') + '</button></div>').join('') + '</div>';
}
function verifyHTML() {
  const verify = verifyList();
  return (verify.length ? '<div class="card warn"><h3>⚠ Por verificar</h3><p class="hint">' + verify.length + ' persona(s) por verificar.</p></div>' : '');
}

const SESIONES = [
  { id:'secretario', nombre:'Secretario', img:'img/sesion-secretario.jpg', dentro:'img/sesion-secretario-dentro.jpg',
    recordatorio:'Organizado y sin posponer: informes, cuentas y asuntos legales a tiempo.',
    info:'<p>El cuerpo de ancianos elige al secretario, y puede designar a otro anciano para que lo ayude. El secretario debe ser organizado y no posponer las cosas (Rom. 12:11). Debe ser capaz de escribir de forma clara y que se entienda.</p><p>El secretario supervisa el trabajo del siervo de cuentas y lo relacionado con la asamblea regional. Se asegura de que se atiendan a tiempo las responsabilidades legales y financieras de la congregación. Si es necesario, el cuerpo de ancianos puede designar a un siervo ministerial capacitado para que lo ayude con tareas como preparar y enviar a la sucursal el informe de la actividad de la congregación en la predicación.</p>' },
  { id:'coordinador', nombre:'Coordinador', img:'img/sesion-coordinador.jpg', dentro:'img/sesion-coordinador-dentro.jpg',
    recordatorio:'Buen organizador, con modestia: anuncios, presidentes, lectores y tareas.',
    info:'<p>El superintendente de circuito nombra al coordinador del cuerpo de ancianos. El cuerpo de ancianos puede designar a uno o dos ancianos para que lo ayuden. El coordinador debe tener menos de 80 años, ser buen organizador y atender con diligencia sus responsabilidades (Rom. 12:8). No es el coordinador de la congregación. Debe ver siempre con modestia su asignación, valorar con humildad a sus compañeros ancianos y agradecer sus consejos (Prov. 15:22; Mat. 23:8).</p><p>Supervisa el trabajo de los acomodadores, del coordinador de discursos públicos y del coordinador de apoyo a audio y video, así como el programa de los presidentes del discurso público y de los lectores del Estudio de La Atalaya. Revisa y aprueba todos los anuncios que se hacen a la congregación. Organiza las auditorías de la contabilidad. Se encarga de que dos hermanos se reúnan con quienes desean ser publicadores no bautizados y asigna ancianos para analizar las preguntas con los candidatos al bautismo.</p>' },
  { id:'sp', nombre:'SP · Superintendente de servicio', img:'img/sesion-sp.jpg', dentro:'img/sesion-sp-dentro.jpg',
    recordatorio:'Entusiasmo en el ministerio: capacitar, visitar los grupos y motivar a todos.',
    info:'<p>El cuerpo de ancianos elige al superintendente de servicio, y puede designar a otro anciano para que lo ayude. Se interesa mucho por la participación y eficacia de los publicadores en el ministerio. Debe mostrar entusiasmo y motivar a otros a participar al máximo en el ministerio (Rom. 12:11). Es hábil en las diferentes facetas del ministerio y está atento a quién necesita capacitación y puede dársela.</p><p>Supervisa el trabajo de los siervos de publicaciones y de territorios. Se asegura de que las personas sordas, ciegas o con baja visión puedan solicitar publicaciones en el formato que prefieran. Organiza la predicación en días festivos y durante las campañas especiales.</p><p>Visita todos los grupos para el servicio del campo por lo menos una vez al año. En esas visitas, dirige la reunión para el servicio del campo y predica con el grupo. Analiza con el superintendente de grupo y el auxiliar la actividad en el ministerio de cada publicador y si los planes del grupo para predicar son adecuados.</p>' },
  { id:'vymc', nombre:'VYMC · Vida y Ministerio Cristiano', img:'img/sesion-vymc.jpg', dentro:'img/sesion-vymc-dentro.jpg',
    recordatorio:'Preparar la reunión de entre semana: Tesoros, Maestros, Vida cristiana y Estudio.',
    info:'<p>Aquí se prepara el programa de la reunión de entre semana con la Guía de actividades: Tesoros de la Biblia, Seamos mejores maestros, Nuestra vida cristiana y el Estudio bíblico de la congregación.</p>',
    capitulos:[{"titulo": "Responsabilidades", "parrafos": ["<p>Aquí se prepara el programa de la reunión de entre semana con la Guía de actividades: Tesoros de la Biblia, Seamos mejores maestros, Nuestra vida cristiana y el Estudio bíblico de la congregación.</p>"]}, {"titulo": "Instrucciones para la reunión Vida y Ministerio Cristianos (párrafos 1-15)", "img": "img/vymc-instrucciones.jpg", "dentro": "img/vymc-instrucciones-dentro.jpg", "inicio": 1, "parrafos": ["<p>1. Este documento contiene pautas para quienes participan en la reunión Vida y Ministerio Cristianos. Antes de preparar su intervención, los participantes deben repasar estas instrucciones y las indicaciones que encontrarán en la Guía de actividades para la reunión Vida y Ministerio Cristianos. Se debe animar a todos los publicadores a presentar asignaciones de estudiante. También podrán participar las personas que se relacionen activamente con la congregación si aceptan las enseñanzas bíblicas y viven de acuerdo con los principios cristianos. Si alguien desea matricularse antes de ser publicador, el superintendente de la reunión Vida y Ministerio analizará los requisitos con él y posteriormente le hará saber si los cumple. En esta conversación debe estar también quien le da clases de la Biblia (o uno de sus padres que sea creyente). Los requisitos son los mismos que para ser publicador no bautizado (od cap. 8 párr. 8).</p>", "<p>2. <strong>Palabras De Introducción.</strong> Un minuto. Después de la canción y la oración, el presidente de la reunión despertará el interés del auditorio por el programa. Destacará los puntos que beneficien más a la congregación.</p>", "<p>3. <strong>Tesoros De La Biblia.</strong> Discurso (10 minutos). En la Guía de actividades aparecen el título y dos o tres puntos principales. Este discurso estará a cargo de un anciano o de un siervo ministerial competente. Cuando empiece a leerse un nuevo libro de la Biblia, se verá un video de presentación. El orador puede relacionar algunos puntos del video con el tema del discurso, pero debe asegurarse de explicar los puntos mencionados en la Guía de actividades. También debe utilizar las imágenes según sea necesario para destacar las ideas clave. Se puede usar información adicional, siempre y cuando contribuya a desarrollar los puntos indicados para esta parte.</p>", "<p>4. <strong>Busquemos perlas escondidas (10 minutos).</strong> Esta parte sigue un formato de preguntas y respuestas <strong>sin introducción ni conclusión</strong>. Estará a cargo de un anciano o de un siervo ministerial competente. El hermano tiene que hacer las dos preguntas. Puede decidir si se leerán los versículos citados. Los comentarios del auditorio deben durar <strong>30 segundos o menos</strong>.</p>", "<p>5. <strong>Lectura de la Biblia (4 minutos).</strong> Esta asignación estará a cargo de un varón. El estudiante debe leer el pasaje indicado <strong>sin hacer comentarios de introducción ni de conclusión</strong>. El presidente de la reunión se centrará en ayudar a los estudiantes a leer con sentido, exactitud, fluidez y naturalidad, a modular la voz, a hacer bien las pausas y a dar el énfasis adecuado. Puesto que algunas lecturas son más largas que otras, el superintendente de la reunión Vida y Ministerio tomará en cuenta las capacidades de los estudiantes a la hora de asignarlas.</p>", "<p>6. <strong>Seamos Mejores Maestros.</strong> Quince minutos. El objetivo de esta sección es dar a todos la oportunidad de practicar para el ministerio y mejorar sus habilidades a la hora de conversar, predicar y enseñar. Si es necesario, los ancianos pueden recibir asignaciones de estudiante. Los estudiantes tendrán en cuenta la lección del folleto Maestros o del folleto Una obra de amor que se indica entre paréntesis en la Guía de actividades. Algunas semanas se programan análisis con el auditorio, que deberán ser presentados por un anciano o un siervo ministerial capacitado. (Mira el   párrafo 16 sobre cómo presentar los análisis con el auditorio).</p>", "<p>7. <strong>Empecemos conversaciones.</strong> Esta asignación estará a cargo de un estudiante o de una estudiante. Su ayudante será alguien del <strong>mismo sexo</strong> o un familiar. Ambos podrán estar sentados o de pie. (Para más información sobre el contenido y las circunstancias de la conversación, mira los   párrafos 13 y   14).</p>", "<p>8. <strong>Hagamos revisitas.</strong> Esta asignación estará a cargo de un estudiante o de una estudiante. Su ayudante será alguien del <strong>mismo sexo</strong> (km 5/97 pág. 2). Ambos podrán estar sentados o de pie. El estudiante debe mostrar qué decir al volver a visitar a una persona con la que se conversó anteriormente. (Para más información sobre el contenido y las circunstancias de la conversación, mira los   párrafos 13 y   14).</p>", "<p>9. ¿Qué dirías? Esta parte se ha diseñado para ayudar a los publicadores a ser flexibles en la predicación. El presidente de la reunión, u otro anciano o siervo ministerial competente, la presentará en forma de análisis con el auditorio. La información debe aplicarse a las circunstancias de la zona.</p>", "<p>10. <strong>Hagamos discípulos.</strong> Esta asignación estará a cargo de un estudiante o de una estudiante. Su ayudante será alguien del <strong>mismo sexo</strong> (km 5/97 pág. 2). Ambos podrán estar sentados o de pie. Cuando se trate de un fragmento de una sesión de estudio que ya ha comenzado, no es necesario hacer una introducción ni una conclusión, a menos que el estudiante esté trabajando en esos aspectos. Tampoco es necesario leer en voz alta toda la información, aunque se puede hacer.</p>", "<p>11. <strong>Expliquemos nuestras creencias.</strong> Si se trata de un discurso, esta asignación estará a cargo de un estudiante varón. Si es una escenificación, podrá asignarse a un estudiante o una estudiante. Su ayudante será alguien del <strong>mismo sexo</strong> o un familiar. El estudiante debe responder con tacto y de forma clara la pregunta que plantea el título apoyándose en la referencia que se suministra. El estudiante puede mencionar o no la publicación de la referencia.</p>", "<p>12. <strong>Discurso.</strong> Esta asignación estará a cargo de un estudiante varón, que la presentará como un discurso. Cuando se base en el apéndice A del folleto Una obra de amor, el estudiante debe destacar cómo pueden usarse los versículos en el ministerio. Por ejemplo, podría explicar qué significa un versículo, cuándo usarlo o cómo emplearlo para razonar con alguien. Cuando se base en alguna de las lecciones del folleto, debe centrarse en la forma de aplicarlo en el ministerio. Si lo ve práctico, podría destacar el ejemplo que aparece en el punto 1 de la lección o alguno de los versículos adicionales que aparecen en ella.</p>", "<p>13. <strong>Contenido.</strong> Las instrucciones de este párrafo y del siguiente se refieren a las asignaciones “Empecemos conversaciones” y “Hagamos revisitas”. Salvo indicación contraria, el objetivo del estudiante será compartir una verdad bíblica sencilla que sea pertinente para su interlocutor y sentar las bases para seguir conversando posteriormente. El estudiante debe elegir un asunto que sea oportuno y práctico para la zona. Presentar una publicación o video del kit de enseñanza es opcional. En vez de escenificar una presentación memorizada, deben practicarse las habilidades necesarias para conversar, como la naturalidad y el interés sincero.</p>", "<p>14. <strong>Circunstancias de la conversación.</strong> El estudiante debe aplicar a la situación local los escenarios generales que se señalan. Por ejemplo: 1) De casa en casa. Incluye tanto la predicación en los hogares (sea en persona, por teléfono o por carta) como las conversaciones siguientes con quienes se contactó en esta modalidad de predicación. 2) Predicación informal. Se refiere a aquellas situaciones en las que una conversación cotidiana se convierte en una oportunidad para dar testimonio. Por ejemplo, compartir un texto bíblico con alguien en el trabajo, la escuela, el vecindario, el transporte público, etc. 3) Predicación pública. Este escenario incluiría la predicación con los carritos y la predicación en los negocios, las calles, los parques, los estacionamientos u otros lugares donde haya gente.</p>", "<p>15. <strong>Uso de videos y publicaciones.</strong> Según las circunstancias, el estudiante puede decidir si presentará algún video o publicación. Si la asignación incluye un video, o si el estudiante decide usarlo, <strong>no debe reproducirlo</strong>, pero sí presentarlo y analizarlo.</p>"]}, {"titulo": "Instrucciones para la reunión Vida y Ministerio Cristianos (párrafos 16-30)", "img": "img/vymc-instrucciones-dentro.jpg", "dentro": "img/vymc-instrucciones.jpg", "inicio": 16, "parrafos": ["<p>16. <strong>Nuestra Vida Cristiana.</strong> Esta sección empieza con una canción. Durante los primeros 15 minutos habrá una o dos asignaciones que ayudarán al auditorio a poner en práctica la Palabra de Dios. A menos que se indique lo contrario, estas podrán asignarse a un anciano o a un siervo ministerial competente, a excepción de la parte sobre necesidades de la congregación, que <strong>siempre estará a cargo de un anciano</strong>. Cuando se tenga que hacer un análisis con el auditorio, el hermano podrá formular preguntas durante toda su intervención, no solo las que se le suministran. Debe hacer una introducción breve que permita suficiente tiempo para tratar los puntos principales y para que el auditorio participe. Si se incluye una entrevista, es preferible que el entrevistado hable desde la plataforma y no desde su asiento, si es posible.</p>", "<p>17. <strong>Estudio bíblico de la congregación (30 minutos).</strong> Estará a cargo de un anciano competente. (En congregaciones con pocos ancianos, pueden usarse siervos ministeriales competentes). El cuerpo de ancianos decidirá quiénes están capacitados para dirigirlo. Deben ser hermanos capaces de <strong>terminar a tiempo</strong>, destacar los textos bíblicos clave y ayudar a todos a ver el valor práctico de la información. Para lograrlo, les será muy útil repasar la información sobre cómo dirigir las secciones de preguntas y respuestas (w23.04 pág. 24, recuadro). Una vez que se haya analizado bien la información asignada, no hace falta completar los 30 minutos. Si es posible, cada semana deben utilizarse conductores y lectores diferentes. Cuando el presidente de la reunión le pida al conductor que acorte el estudio, este decidirá cómo hacerlo. Una opción es no leer algunos párrafos.</p>", "<p>18. <strong>Palabras De Conclusión.</strong> Tres minutos. El presidente repasará algunas ideas particularmente útiles que se hayan analizado. Según lo permita el tiempo, podrá hacerlo invitando al auditorio a comentar los aspectos que consideren beneficiosos. También despertará el interés por el programa de la semana siguiente y, si es posible, mencionará los nombres de los estudiantes que participarán. A menos que se indique lo contrario, los anuncios y las cartas se leerán durante sus palabras de conclusión. La información sobre asuntos cotidianos de la congregación (como los horarios de predicación y los turnos de limpieza) <strong>no se anunciará desde la plataforma</strong>, sino que se colocará en el tablero de anuncios. Si no hay tiempo suficiente para leer las cartas o hacer los anuncios necesarios, el presidente pedirá a los encargados de la sección “Nuestra vida cristiana” que acorten sus intervenciones (mira los   párrafos 17 y   20). La reunión terminará con canción y oración.</p>", "<p>19. <strong>Palabras De Ánimo Y Consejo.</strong> Después de cada asignación de estudiante, el presidente tiene <strong>alrededor de un minuto</strong> para felicitarlo y darle consejos tomados de la lección asignada. Cuando anuncie una asignación, no debe decir qué lección está practicando el estudiante. Al terminar la asignación, y después de felicitar al estudiante, el presidente puede mencionar la lección y decir por qué lo hizo bien o explicar amablemente por qué debería darle más atención y cómo hacerlo. También puede mencionar otros detalles de la escenificación que crea que pueden beneficiar al estudiante o al auditorio. Después de la reunión o en otro momento, pueden darse <strong>en privado</strong> otros consejos constructivos basados en el folleto Una obra de amor, el folleto Maestros o el libro Benefíciese, ya sea sobre la lección asignada o sobre alguna otra. (En los   párrafos 20,   25 y   26 encontrarás más información sobre las funciones del presidente de la reunión Vida y Ministerio, y del consejero auxiliar).</p>", "<p>20. <strong>Tiempo.</strong> <strong>Ninguna asignación debe pasarse de tiempo</strong> (incluidos los comentarios del presidente). Aunque la Guía de actividades indica un tiempo para cada asignación, si la información se ha tratado adecuadamente, no hace falta añadirle más solo para rellenar. Si alguien se pasa de tiempo, el presidente o el consejero auxiliar deben aconsejarlo <strong>en privado</strong> (mira los   párrafos 25 y   26). La duración total de la reunión, con canciones y oraciones incluidas, será de <strong>1 hora y 45 minutos</strong>.</p>", "<p>21. <strong>Visita Del Superintendente De Circuito.</strong> Durante la visita del superintendente de circuito, se seguirá el programa de la Guía de actividades con algunas modificaciones. En vez del “Estudio bíblico de la congregación”, el superintendente de circuito presentará un discurso de servicio de 30 minutos. Antes del discurso, el presidente de la reunión hará un repaso del programa, despertará el interés por el programa de la semana siguiente, hará los anuncios y leerá las cartas necesarias, y presentará al superintendente de circuito. Después de pronunciar el discurso, el superintendente de circuito concluirá el programa con la canción que haya elegido. Él puede invitar a un hermano para que haga la oración. Durante la visita, no habrá clases auxiliares en el idioma de la congregación. Los grupos en otros idiomas podrán tener sus reuniones, pero escucharán con el resto de la congregación el discurso de servicio que pronunciará el superintendente de circuito.</p>", "<p>22. <strong>Semana De Asamblea.</strong> La semana en la que haya asamblea <strong>no se celebrarán reuniones</strong> de congregación. Se le recordará a la congregación que la información de esa semana debe estudiarse individualmente o en familia.</p>", "<p>23. <strong>Semana De La Conmemoración.</strong> Cuando la Conmemoración se celebre entre semana, <strong>se cancelará la reunión Vida y Ministerio</strong>.</p>", "<p>24. <strong>Superintendente De La Reunión Vida Y Ministerio.</strong> Es un anciano seleccionado por el cuerpo de ancianos. Tiene que asegurarse de que la reunión esté bien organizada y de que se sigan estas instrucciones. Debe estar en constante comunicación con el consejero auxiliar. En cuanto esté disponible una nueva Guía de actividades, asignará todas las intervenciones de la reunión de entre semana de esos dos meses: las asignaciones de estudiante, las que no son de estudiante y la presidencia de la reunión de entre semana. Para estas dos últimas, debe elegir entre los hermanos aprobados por el cuerpo de ancianos (mira los   párrafos 3-17 y   25). Al asignar las intervenciones (de estudiante o no) debe tomar en cuenta la edad de los hermanos, su experiencia y su libertad para hablar sobre el tema en cuestión. Las asignaciones deben entregarse con <strong>al menos tres semanas de antelación</strong>. En el caso de las asignaciones de estudiante, deberá usarse el formulario Asignación para la reunión Vida y Ministerio Cristianos (S-89). El superintendente también se asegurará de que el programa completo de la reunión se coloque en el tablero de anuncios. El cuerpo de ancianos puede asignar a otro anciano o siervo ministerial para que le ayude; pero <strong>solo los ancianos pueden asignar</strong> las partes que no son para estudiantes.</p>", "<p>25. <strong>Presidente De La Reunión Vida Y Ministerio.</strong> Cada semana, un anciano presidirá toda la reunión Vida y Ministerio (en congregaciones con pocos ancianos, puede usarse a siervos ministeriales competentes). El presidente debe preparar las palabras de introducción y conclusión. También debe presentar todas las intervenciones y, si hay pocos ancianos, quizás tenga que encargarse de algunas, sobre todo de las que solamente consisten en mostrar un video. Los comentarios de transición entre una asignación y otra deben ser muy breves. El cuerpo de ancianos decidirá quiénes están capacitados para esta función. Los ancianos seleccionados se irán turnando. Dependiendo de las circunstancias, el superintendente de la reunión Vida y Ministerio quizás tenga que asumir la presidencia más veces que los demás ancianos competentes. Por lo general, si un anciano califica para dirigir el “Estudio bíblico de la congregación”, es probable que también califique para presidir la reunión. Sin embargo, hay que tener en cuenta que el presidente debe saber felicitar a los estudiantes y, cuando haga falta, dar consejos prácticos con cariño. También es responsable de que la reunión termine a tiempo (mira los   párrafos 18 y   20). A fin de ahorrar tiempo, si hay espacio en la plataforma y el presidente así lo desea, se puede usar un micrófono de pie para presentar a los participantes mientras se van situando detrás del atril. También puede colocarse en la plataforma una mesa y una silla para que el presidente se siente durante la lectura de la Biblia y la sección “Seamos mejores maestros”.</p>", "<p>26. <strong>Consejero Auxiliar.</strong> Es responsabilidad del consejero auxiliar aconsejar <strong>en privado</strong>, cuando sea necesario, a los ancianos y a los siervos ministeriales que participen en la reunión Vida y Ministerio, pronuncien discursos públicos, dirijan el Estudio de La Atalaya o el “Estudio bíblico de la congregación”, o sean lectores (mira el   párrafo 20).</p>", "<p>27. <strong>Clases Auxiliares.</strong> Dependiendo de la cantidad de estudiantes, las congregaciones podrán organizar clases auxiliares. Cada una contará con un consejero capacitado, <strong>preferiblemente un anciano</strong>. Si es necesario, puede utilizarse a un siervo ministerial capacitado. El cuerpo de ancianos decidirá quiénes pueden cumplir esta función y si será rotativa. El consejero debe seguir el procedimiento señalado en el   párrafo 19. Se pedirá a los estudiantes que se dirijan a las salas auxiliares después de la asignación “Busquemos perlas escondidas”, de la sección “Tesoros de la Biblia”. Deben volver a la sala principal cuando termine la última asignación de estudiante de la reunión.</p>", "<p>28. <strong>Videos.</strong> Durante la reunión de entre semana se usarán algunos videos que estarán disponibles para diferentes dispositivos en la aplicación JW Library®.</p>", "<p>© 2026 Watch Tower Bible and Tract Society of Pennsylvania</p>", "<p>S-38-S 8/26</p>"]}] }
];
let uiLibro = '';
let uiLibroCap = -1;
function sesionCardHTML(ses) {
  return '<article class="sesion-card sesion-jworg"><img class="sesion-img" src="' + ses.img + '" alt="">' +
    '<div class="sesion-body"><p class="sesion-kicker">Recordatorio</p><h3>' + esc(ses.nombre) + '</h3>' +
    '<p class="sesion-rec">' + esc(ses.recordatorio) + '</p>' +
    '<button type="button" class="btn btn-primary" data-sesion-open="' + ses.id + '">Abrir</button>' +
    '</div></article>';
}
function sesionHeadHTML(id) {
  const ses = SESIONES.find((x) => x.id === id);
  if (!ses) return '';
  return sesionCardHTML(ses);
}
/* Libro de introducción de cada sesión: página completa tipo Estudio
   de La Atalaya / del libro, con todo el contenido de responsabilidades
   ya guardado (sin inventar información). Las referencias bíblicas se
   vuelven azules y tocables en renderAll, con ventana flotante y audio. */
function libroCapitulos(ses) {
  if (Array.isArray(ses.capitulos) && ses.capitulos.length) return ses.capitulos;
  const pars = (ses.info.match(/<p>[\s\S]*?<\/p>/g) || [ses.info]);
  return [{ titulo: 'Responsabilidades', parrafos: pars }];
}
function libroMenuCapHTML(ses, caps) {
  return '<nav class="libro-menu no-print" aria-label="Capítulos"><span class="libro-menu-label">Capítulos</span><div class="libro-menu-row">' +
    caps.map((c, i) => '<button type="button" class="libro-chip' + (i === uiLibroCap ? ' active' : '') + '" data-libro-cap="' + i + '">' + (i + 1) + '. ' + esc(c.titulo) + '</button>').join('') +
    '</div></nav>';
}
function libroMenuParHTML(cap) {
  return '<nav class="libro-menu libro-menu-par no-print" aria-label="Párrafos"><span class="libro-menu-label">Párrafos</span><div class="libro-menu-row">' +
    cap.parrafos.map((_, i) => '<button type="button" class="libro-chip" data-libro-par="' + i + '">¶ ' + ((cap.inicio||1) + i) + '</button>').join('') +
    '</div></nav>';
}
function viewLibro() {
  const ses = SESIONES.find((x) => x.id === uiLibro);
  if (!ses) return viewInicio();
  const caps = libroCapitulos(ses);
  const cap = caps[uiLibroCap];
  const head = '<button type="button" class="btn libro-back no-print" data-libro-back="1">‹ Volver</button>' +
    libroMenuCapHTML(ses, caps) + (cap ? libroMenuParHTML(cap) : '');
  if (!cap) {
    return head + '<article class="sesion-card sesion-jworg libro-page">' +
      '<img class="sesion-img libro-cover" src="' + ses.img + '" alt="">' +
      '<div class="sesion-body libro-body">' +
      '<p class="sesion-kicker">Libro de introducción</p>' +
      '<h2 class="libro-title">' + esc(ses.nombre) + '</h2>' +
      '<p class="sesion-rec libro-rec">' + esc(ses.recordatorio) + '</p>' +
      '<img class="sesion-img-dentro libro-img" src="' + ses.dentro + '" alt="">' +
      '<h3 class="libro-chapter">Capítulos</h3><div class="libro-index">' +
      caps.map((c, i) => '<button type="button" class="libro-index-item" data-libro-cap="' + i + '"><span>' + (i + 1) + '. ' + esc(c.titulo) + '</span><span aria-hidden="true">›</span></button>').join('') +
      '</div></div></article>';
  }
  return head + '<article class="sesion-card sesion-jworg libro-page">' +
     '<img class="sesion-img libro-cover" src="' + (cap.img || ses.img) + '" alt="">' +
    '<div class="sesion-body libro-body">' +
    '<p class="sesion-kicker">' + esc(ses.nombre) + ' · Capítulo ' + (uiLibroCap + 1) + '</p>' +
    '<h2 class="libro-title">' + esc(cap.titulo) + '</h2>' +
    '<img class="sesion-img-dentro libro-img" src="' + (cap.dentro || ses.dentro) + '" alt="">' +
    '<div class="sesion-info libro-info">' +
    cap.parrafos.map((par, i) => { const n=(cap.inicio||1)+i; const clean=par.replace(new RegExp('^<p>\\s*'+n+'\\.\\s*'),'<p>'); return clean.replace('<p>', '<p id="libro-p-' + i + '" data-libro-key="' + ses.id + '-' + uiLibroCap + '-' + n + '" class="libro-par"><span class="libro-par-num" aria-hidden="true">' + n + '</span> '); }).join('') +
    '</div>' +
    '<div class="libro-nav-end no-print">' + (uiLibroCap>0?'<button type="button" class="btn libro-nav-btn" data-libro-cap="'+(uiLibroCap-1)+'">‹ Capítulo '+uiLibroCap+'</button>':'<span></span>') + (uiLibroCap<caps.length-1?'<button type="button" class="btn libro-nav-btn libro-nav-next" data-libro-cap="'+(uiLibroCap+1)+'">Capítulo '+(uiLibroCap+2)+' ›</button>':'<button type="button" class="btn libro-nav-btn" data-libro-index="1">‹ Capítulos</button>') + '</div>' +
    '</div></article>';
}
function monthPickerHTML(info) {
  return '<div class="month-picker no-print"><button type="button" class="month-current" data-act="month-window">' +
    '<span>📅 ' + esc(info.label) + '</span><span class="month-caret">▾</span></button>' +
    '<div class="month-window" id="monthWindow" hidden>' +
    monthList().map((m) => '<button type="button" class="month-opt' + (m.key === info.key ? ' active' : '') +
      '" data-month="' + m.key + '">' + esc(m.label) + (savedMonthFor(m) ? ' <small>guardado</small>' : '') +
      (m.key === info.key ? ' ✓' : '') + '</button>').join('') + '</div></div>';
}
function viewInicio() {
  const info = currentMonthInfo();
  const status = monthStatus(info);
  return '<h2 class="view-title">Inicio</h2>' +
    monthPickerHTML(info) +
    '<p class="hint">' + esc(info.label) + ': ' + info.weeks.length + ' semanas · asignadas ' + status.filled + ' de ' + status.total + '.</p>' +
    SESIONES.map(sesionCardHTML).join('') + limpiezaCardHTML();
}
function viewSecretario() {
  if (uiS21) return s21HTML();
  if (uiInformes) return informesHTML();
  if (uiHistorial) return historialHTML();
  if (uiGroup >= 0) return groupPageHTML(uiGroup);
  const info = currentMonthInfo();
  const byCat = {};
  state.publishers.forEach((p) => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
  return '<h2 class="view-title">Secretario</h2>' + sesionHeadHTML('secretario') + monthPickerHTML(info) +
    groupsHTML() +
    '<div class="card"><h3>Publicadores</h3><p>' + state.publishers.length + ' en la base de datos: ' +
    ['Anciano','Siervo ms','Publicador · H.','Publicadora · M.','⚠ Verificar'].map((l) =>
      l + ' ' + state.publishers.filter((p) => catTag(p).label === l).length).join(' · ') + '.</p>' +
    '<p class="hint"><span class="cat-chip cat-precursor">Pre. Reg.</span> ' +
    state.publishers.filter((p) => servicioDe(p) === 'pre-reg').length + '</p>' +
    '<button type="button" class="btn" data-act="backup">Copia de seguridad</button></div>' +
    verifyHTML() + roleTasksHTML('secretario');
}
function viewCoordinador() {
  const info = currentMonthInfo();
  return '<h2 class="view-title">Coordinador</h2>' + sesionHeadHTML('coordinador') + monthPickerHTML(info) +
    '<div class="actions no-print"><button type="button" class="btn" data-act="print-month" data-scope="coordinador">PDF · fin de semana</button>' +
    '<button type="button" class="btn" data-act="png-month" data-scope="coordinador">PNG · fin de semana</button></div>' +
    '<h3 class="section-h">Reunión pública · ' + esc(info.label) + '</h3>' +
    '<div id="monthSheets">' + monthSheetsHTML(info, 'coordinador') + '</div>' +
    mechanicalHTML() + weekTasksHTML(info) +
    roleTasksHTML('coordinador');
}
function viewSP() { return spViewHTML(); }
function autoAssignSP() {
  const tasks = state.responsibilities.servicio || [];
  const used = new Set(tasks.map((t) => t.personId).filter(Boolean));
  const pool = state.publishers.filter((p) => !needsVerify(p));
  let filled = 0;
  tasks.forEach((t) => {
    if (t.personId || t.freeName) return;
    const cand = pool.filter((p) => !used.has(p.id))
      .sort((a, b) => autoTaskRank(a) - autoTaskRank(b) || a.name.localeCompare(b.name, 'es'))[0] || pool[0];
    if (cand) { t.personId = cand.id; used.add(cand.id); filled++; }
  });
  save(); renderAll();
  alert(filled ? 'Listo: ' + filled + ' tarea(s) de servicio asignada(s).' : 'Las tareas de servicio ya tienen nombre.');
}

/* ===== v104 Limpieza ligera (PGM-ASEO LIGERO): 26 semanas desde un
   viernes inicial, rotación automática 7,1,2,3,4,5,6. Cada grupo
   limpia viernes y domingo de su semana. Eventos no mueven rotación. */
function ensureLimpieza(st) {
  if (!st.limpieza || typeof st.limpieza !== 'object') st.limpieza = {};
  const L = st.limpieza;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(L.fechaInicial || '')) L.fechaInicial = '2026-12-04';
  if (!L.grupos || typeof L.grupos !== 'object') L.grupos = {};
  LIMP_ORDEN.forEach((g) => {
    if (!L.grupos[g] || typeof L.grupos[g] !== 'object') L.grupos[g] = { resp: LIMP_DEF[g][0], aux: LIMP_DEF[g][1] };
    if (L.grupos[g].resp === undefined) L.grupos[g].resp = LIMP_DEF[g][0];
    if (L.grupos[g].aux === undefined) L.grupos[g].aux = LIMP_DEF[g][1];
  });
  if (!Array.isArray(L.eventos)) L.eventos = LIMP_EVENTOS_DEF.map((e) => ({ fecha: e.fecha, texto: e.texto }));
  L.eventos = L.eventos.filter((e) => e && /^\d{4}-\d{2}-\d{2}$/.test(e.fecha || '') && e.texto);
  return L;
}
function limpiezaData() { return ensureLimpieza(state); }
function limpFecha(iso) { const p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
function limpAdd(d, dias) { const x = new Date(d); x.setDate(x.getDate() + dias); return x; }
const LIMP_MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const LIMP_MESES_C = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
function limpRango(vie, dom) {
  const d1 = String(vie.getDate()).padStart(2, '0'), d2 = String(dom.getDate()).padStart(2, '0');
  if (vie.getMonth() === dom.getMonth() && vie.getFullYear() === dom.getFullYear())
    return d1 + ' y ' + d2 + ' de ' + LIMP_MESES[vie.getMonth()];
  return d1 + ' de ' + LIMP_MESES_C[vie.getMonth()] + ' y ' + d2 + ' de ' + LIMP_MESES_C[dom.getMonth()];
}
function limpiezaSemanas() {
  const L = limpiezaData();
  const ini = limpFecha(L.fechaInicial);
  const hoy = new Date(); hoy.setHours(12, 0, 0, 0);
  const semanas = [];
  for (let i = 0; i < 26; i++) {
    const vie = limpAdd(ini, i * 7), dom = limpAdd(vie, 2);
    const g = LIMP_ORDEN[i % 7];
    semanas.push({ i, vie, dom, grupo: g, resp: L.grupos[g].resp, aux: L.grupos[g].aux,
      fecha: limpRango(vie, dom), pasada: dom < hoy });
  }
  const actual = semanas.find((s) => !s.pasada) || semanas[semanas.length - 1];
  semanas.forEach((s) => { s.actual = s === actual; });
  return semanas;
}
function limpiezaCardHTML() {
  const s = limpiezaSemanas().find((x) => x.actual);
  return '<article class="sesion-card sesion-jworg"><img class="sesion-img" src="img/grupo-manos.jpg" alt="">' +
    '<div class="sesion-body"><p class="sesion-kicker">Recordatorio</p><h3>Limpieza ligera</h3>' +
    '<p class="sesion-rec">Esta semana limpia el Grupo ' + s.grupo + ': ' + esc(s.resp) + ' y ' + esc(s.aux) +
    ', viernes y domingo después de la reunión.</p>' +
    '<button type="button" class="btn btn-primary" data-limpieza-open="1">Abrir</button></div></article>';
}
function limpEventoFecha(iso) {
  const d = limpFecha(iso);
  const dias = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  return dias[d.getDay()] + ', ' + d.getDate() + ' de ' + LIMP_MESES_C[d.getMonth()].toLowerCase() + ' de ' + d.getFullYear();
}
function viewLimpieza() {
  const L = limpiezaData();
  const semanas = limpiezaSemanas();
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const eventos = L.eventos.slice().sort((a, b) => a.fecha.localeCompare(b.fecha));
  const proximos = eventos.filter((e) => limpFecha(e.fecha) >= hoy);
  const filas = semanas.map((s) =>
    '<tr class="' + (s.actual ? 'limp-actual' : s.pasada ? 'limp-pasada' : '') + '">' +
    '<td>' + esc(s.fecha) + '</td><td class="limp-grupo">Grupo ' + s.grupo + '</td>' +
    '<td>' + esc(s.resp) + '</td><td>' + esc(s.aux) + '</td></tr>').join('');
  const evHTML = (proximos.length ? proximos : eventos).map((e) =>
    '<div class="limp-evento"><span class="limp-evento-fecha">' + esc(limpEventoFecha(e.fecha)) + '</span>' +
    '<span>' + esc(e.texto) + '</span></div>').join('');
  const gruposEdit = LIMP_ORDEN.map((g) =>
    '<div class="limp-grupo-edit"><strong>Grupo ' + g + '</strong>' +
    '<label class="field"><span>Responsable</span><input type="text" data-limp-resp="' + g + '" value="' + esc(L.grupos[g].resp) + '"></label>' +
    '<label class="field"><span>Auxiliar</span><input type="text" data-limp-aux="' + g + '" value="' + esc(L.grupos[g].aux) + '"></label></div>').join('');
  const eventosEdit = eventos.map((e, i) =>
    '<div class="limp-evento-edit"><input type="date" data-limp-ev-fecha="' + i + '" value="' + esc(e.fecha) + '">' +
    '<input type="text" data-limp-ev-texto="' + i + '" value="' + esc(e.texto) + '">' +
    '<button type="button" class="btn btn-small btn-danger" data-limp-ev-del="' + i + '">Borrar</button></div>').join('');
  return '<h2 class="view-title limp-title">LIMPIEZA LIGERA</h2>' +
    '<p class="limp-sub">DESPUÉS DE CADA REUNIÓN</p>' +
    '<div class="card limp-card"><div class="limp-tabla-wrap"><table class="limp-tabla">' +
    '<thead><tr><th>FECHA ASIGNADA</th><th>GRUPO</th><th>RESPONSABLE</th><th>AUXILIAR</th></tr></thead>' +
    '<tbody>' + filas + '</tbody></table></div></div>' +
    '<div class="card"><h3>PRÓXIMOS EVENTOS</h3>' + (evHTML || '<p class="hint">Sin eventos.</p>') + '</div>' +
    '<div class="card"><h3>Configuración</h3>' +
    '<label class="field"><span>Fecha inicial (viernes)</span><input id="limpFechaInicial" type="date" value="' + esc(L.fechaInicial) + '"></label>' +
    gruposEdit +
    '<h3 class="limp-h3">Eventos especiales</h3>' + eventosEdit +
    '<div class="limp-evento-edit"><input type="date" id="limpEvNuevaFecha">' +
    '<select id="limpEvNuevaOpcion"><option value="">Opción rápida…</option>' +
    LIMP_OPCIONES.map((o) => '<option value="' + esc(o) + '">' + esc(o) + '</option>').join('') + '</select></div>' +
    '<div class="limp-evento-edit"><input type="text" id="limpEvNuevoTexto" placeholder="Texto del evento">' +
    '<button type="button" class="btn btn-primary" id="limpEvAgregar">Agregar evento</button></div>' +
    '</div>';
}
function bindLimpieza() {
  const L = limpiezaData();
  const fi = document.getElementById('limpFechaInicial');
  if (fi) fi.addEventListener('change', () => { if (fi.value) { L.fechaInicial = fi.value; save(); renderAll(); } });
  document.querySelectorAll('[data-limp-resp]').forEach((el) => el.addEventListener('change', () => {
    L.grupos[el.dataset.limpResp].resp = el.value.trim(); save(); renderAll(); }));
  document.querySelectorAll('[data-limp-aux]').forEach((el) => el.addEventListener('change', () => {
    L.grupos[el.dataset.limpAux].aux = el.value.trim(); save(); renderAll(); }));
  const eventosOrd = () => L.eventos.slice().sort((a, b) => a.fecha.localeCompare(b.fecha));
  document.querySelectorAll('[data-limp-ev-fecha]').forEach((el) => el.addEventListener('change', () => {
    const ev = eventosOrd()[+el.dataset.limpEvFecha]; if (ev && el.value) { ev.fecha = el.value; save(); renderAll(); } }));
  document.querySelectorAll('[data-limp-ev-texto]').forEach((el) => el.addEventListener('change', () => {
    const ev = eventosOrd()[+el.dataset.limpEvTexto]; if (ev) { ev.texto = el.value.trim(); save(); renderAll(); } }));
  document.querySelectorAll('[data-limp-ev-del]').forEach((el) => el.addEventListener('click', () => {
    const ev = eventosOrd()[+el.dataset.limpEvDel];
    if (ev && confirm('¿Borrar este evento?')) { L.eventos = L.eventos.filter((x) => x !== ev); save(); renderAll(); } }));
  const sel = document.getElementById('limpEvNuevaOpcion');
  const txt = document.getElementById('limpEvNuevoTexto');
  if (sel && txt) sel.addEventListener('change', () => { if (sel.value) txt.value = sel.value; });
  const add = document.getElementById('limpEvAgregar');
  if (add) add.addEventListener('click', () => {
    const f = document.getElementById('limpEvNuevaFecha').value;
    const t = (txt.value || '').trim();
    if (!f || !t) { alert('Pon la fecha y el texto del evento.'); return; }
    L.eventos.push({ fecha: f, texto: t }); save(); renderAll();
  });
}

function viewVYMC() {
  const info = currentMonthInfo();
  const sheets = monthSheetsHTML(info, 'vymc');
  return '<h2 class="view-title">VYMC · Vida y Ministerio Cristiano</h2>' + sesionHeadHTML('vymc') + monthPickerHTML(info) +
    '<div class="actions no-print"><button type="button" class="btn btn-primary" data-act="auto-month" data-scope="vymc">Asignar el mes en automático</button>' +
    '<button type="button" class="btn" data-act="print-month" data-scope="vymc">PDF · Vida y Ministerio</button>' +
    '<button type="button" class="btn" data-act="png-month" data-scope="vymc">PNG · Vida y Ministerio</button></div>' +
    '<div id="monthSheets">' + sheets + '</div>';
}
const THEMES = [
  { id: 'esmeralda', name: 'Cuaderno esmeralda y dorado' },
  { id: 'crema', name: 'Crema verde azulado' },
  { id: 'blanco', name: 'Blanco frío' },
  { id: 'noche', name: 'Azul noche y coral' }
];
const DESIGNS = [
  { id: '1', name: 'Diseño 1 · Hoja aprobada' },
  { id: '2', name: 'Diseño 2 · Tarjetas suaves' },
  { id: '3', name: 'Diseño 3 · Esmeralda y círculos' },
  { id: '4', name: 'Diseño 4 · Cuaderno crema y dorado' }
];
function fontNum() { const n = Number(state.uiFont); return n >= 12 && n <= 24 ? n : 16; }
function applyTheme() {
  document.documentElement.style.setProperty('--fscale', String(fontNum() / 16));
  document.documentElement.dataset.design = state.uiDesign || '1';
  document.documentElement.dataset.theme = state.uiTheme || 'esmeralda';
  document.documentElement.dataset.mode = state.uiMode || 'claro';
}
function viewConfig() {
  /* Nombre de la aplicación solo aquí, en la tuerca, sin icono
     (2026-12-29): en ningún otro lugar se ve la cabecera con nombre. */
  return '<div class="cfg-nombre"><div class="cfg-nombre-app">PROGRAMA</div>' +
    '<p class="cfg-nombre-cong">Pueblo Nuevo Autopan</p></div>' +
    '<h2 class="view-title">Configuración</h2>' +
    '<div class="card"><h3>Congregación</h3>' +
    '<label class="field"><span>Nombre</span><input id="cfgCong" type="text" value="' + esc(congName()) + '"></label>' +
    '<label class="field"><span>Hora de inicio de la reunión</span><input id="cfgStart" type="time" value="' + esc(startTime()) + '"></label>' +
    '<p class="hint">Versión ' + VERSION + '</p></div>' +
    '<div class="card cfg-apariencia"><h3>Apariencia</h3>' +
    '<div class="cfg-sub">Diseño</div>' +
    '<div class="theme-list cfg-grid">' + DESIGNS.map((d) =>
      '<button type="button" class="theme-chip design-chip design-' + d.id + ((state.uiDesign || '1') === d.id ? ' active' : '') +
      '" data-design-pick="' + d.id + '"><span class="theme-swatch"></span>' + esc(d.name.replace(/^Diseño /, '')) + '</button>').join('') + '</div>' +
    '<div class="cfg-sub">Tema visual</div>' +
    '<div class="theme-list cfg-grid">' + THEMES.map((t) =>
      '<button type="button" class="theme-chip theme-' + t.id + ((state.uiTheme || 'esmeralda') === t.id ? ' active' : '') +
      '" data-theme-pick="' + t.id + '"><span class="theme-swatch"></span>' + esc(t.name.replace('Cuaderno ', '')) + '</button>').join('') + '</div>' +
    '<div class="cfg-row"><span class="cfg-sub cfg-sub-inline">Modo</span>' +
    '<button type="button" class="btn btn-small' + ((state.uiMode || 'claro') === 'claro' ? ' btn-primary' : '') + '" data-mode-pick="claro">Claro</button>' +
    '<button type="button" class="btn btn-small' + (state.uiMode === 'oscuro' ? ' btn-primary' : '') + '" data-mode-pick="oscuro">Oscuro</button></div>' +
    '<div class="cfg-sub">Estilo del grupo</div>' +
    '<div class="theme-list cfg-grid cfg-grid-3">' + [['1', '1 · Verde marfil'], ['2', '2 · Crema azul'], ['3', '3 · Color vivo']].map((o) =>
      '<button type="button" class="theme-chip grupo-estilo-chip-' + o[0] + (grupoEstilo() === o[0] ? ' active' : '') +
      '" data-grupo-estilo-pick="' + o[0] + '"><span class="theme-swatch"></span>' + o[1] + '</button>').join('') + '</div>' +
    '<div class="cfg-row cfg-font"><span class="cfg-sub cfg-sub-inline">Letra</span>' +
    '<div class="font-slider"><span class="font-a-small">A</span><input id="cfgFont" type="range" min="12" max="24" step="1" value="' + fontNum() + '" aria-label="Tamaño de la letra"><span class="font-a-large">A</span></div></div></div>' +
    '<div class="card"><h3>Copia de seguridad</h3>' +
    '<button type="button" class="btn" data-act="backup">Exportar copia</button> ' +
    '<button type="button" class="btn" data-act="restore">Importar copia</button>' +
    '<input id="backupFile" type="file" accept="application/json" hidden></div>';
}
const VIEWS = { inicio: viewInicio, secretario: viewSecretario, coordinador: viewCoordinador, sp: viewSP, vymc: viewVYMC, limpieza: viewLimpieza, config: viewConfig };

/* v33 textos bíblicos tocables: ventana flotante wol/JW Notes, texto y
   audio original jw.org solo de los versículos citados. */
const BIBLE_BOOKS = 'Génesis|Gén\\.|Éxodo|Éx\\.|Levítico|Lev\\.|Números|Núm\\.|Deuteronomio|Deut\\.|Josué|Jos\\.|Jueces|Jue\\.|Rut|1 Samuel|1 Sam\\.|2 Samuel|2 Sam\\.|1 Reyes|1 Rey\\.|2 Reyes|2 Rey\\.|1 Crónicas|1 Crón\\.|2 Crónicas|2 Crón\\.|Esdras|Esd\\.|Nehemías|Neh\\.|Ester|Est\\.|Job|Salmos|Sal\\.|Proverbios|Prov\\.|Eclesiastés|Ecl\\.|Cantar de los Cantares|Cant\\.|Isaías|Is\\.|Jeremías|Jer\\.|Lamentaciones|Lam\\.|Ezequiel|Ezeq\\.|Daniel|Dan\\.|Oseas|Os\\.|Joel|Amós|Am\\.|Abdías|Abd\\.|Jonás|Jon\\.|Miqueas|Miq\\.|Nahúm|Nah\\.|Habacuc|Hab\\.|Sofonías|Sof\\.|Ageo|Ag\\.|Zacarías|Zac\\.|Malaquías|Mal\\.|Mateo|Mat\\.|Marcos|Mar\\.|Lucas|Luc\\.|Juan|Hechos|Hech\\.|Romanos|Rom\\.|1 Corintios|1 Cor\\.|2 Corintios|2 Cor\\.|Gálatas|Gál\\.|Efesios|Efes\\.|Filipenses|Filip\\.|Colosenses|Col\\.|1 Tesalonicenses|1 Tes\\.|2 Tesalonicenses|2 Tes\\.|1 Timoteo|1 Tim\\.|2 Timoteo|2 Tim\\.|Tito|Filemón|Filem\\.|Hebreos|Heb\\.|Santiago|Sant\\.|1 Pedro|1 Ped\\.|2 Pedro|2 Ped\\.|1 Juan|2 Juan|3 Juan|Judas|Jud\\.|Apocalipsis|Apoc\\.';
const BIBLE_RE = new RegExp('\\b(?:' + BIBLE_BOOKS + ')\\s+\\d+(?::\\d+(?:\\s*[-–]\\s*(?:\\d+:)?\\d+)?(?:\\s*,\\s*\\d+(?:\\s*[-–]\\s*\\d+)?)*|(?:\\s*,\\s*\\d+)+)?', 'gi');
function linkifyBibleRefs(root) {
  if (!root || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p || p.closest('button,select,input,textarea,a,.bible-ref,#bibleFloat')) return NodeFilter.FILTER_REJECT;
      BIBLE_RE.lastIndex = 0;
      return BIBLE_RE.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    let last = 0; let m; BIBLE_RE.lastIndex = 0;
    while ((m = BIBLE_RE.exec(node.nodeValue))) {
      if (m.index > last) frag.appendChild(document.createTextNode(node.nodeValue.slice(last, m.index)));
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'bible-ref'; b.dataset.bibleRef = m[0]; b.textContent = m[0];
      frag.appendChild(b); last = m.index + m[0].length;
    }
    if (last < node.nodeValue.length) frag.appendChild(document.createTextNode(node.nodeValue.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
}
let bibleAudio = null;
function closeBibleFloat() {
  const el = document.getElementById('bibleFloat');
  if (el) el.remove();
  if (bibleAudio) { bibleAudio.pause(); bibleAudio = null; }
  document.removeEventListener('pointerdown', bibleOutside, true);
}
function bibleOutside(e) {
  const el = document.getElementById('bibleFloat');
  if (el && !el.contains(e.target) && !e.target.closest('.bible-ref')) closeBibleFloat();
}
function playBibleAudio(audio, btn) {
  if (!audio || !audio.url) return;
  if (bibleAudio && !bibleAudio.paused) { bibleAudio.pause(); btn.textContent = '▶'; return; }
  const parts = [audio].concat(audio.next || []);
  let pi = 0; let si = 0;
  const playPart = () => {
    const part = parts[pi]; if (!part) { btn.textContent = '▶'; return; }
    const segs = (part.segments && part.segments.length) ? part.segments : [{ start: part.start || 0, end: part.end }];
    si = 0;
    bibleAudio = new Audio(part.url);
    bibleAudio.currentTime = segs[0].start || 0;
    bibleAudio.ontimeupdate = () => {
      const seg = segs[si]; if (!seg || seg.end == null) return;
      if (bibleAudio.currentTime >= seg.end) {
        si++;
        if (si < segs.length) bibleAudio.currentTime = segs[si].start;
        else { bibleAudio.pause(); pi++; playPart(); }
      }
    };
    bibleAudio.onended = () => { pi++; playPart(); };
    bibleAudio.play().then(() => { btn.textContent = '❚❚'; }).catch(() => { btn.textContent = '▶'; });
  };
  playPart();
}
/* Ventana flotante movible a cualquier lado de la página (v41):
   se arrastra por la cinta gris, queda dentro de la pantalla. */
function floatClamp(box){
  const w=box.offsetWidth,h=box.offsetHeight;
  box.style.left=Math.max(4,Math.min(window.innerWidth-w-4,box.offsetLeft))+'px';
  box.style.top=Math.max(4,Math.min(window.innerHeight-Math.min(h,window.innerHeight-8)-4,box.offsetTop))+'px';
}
function floatPlace(box,anchor){
  const r=anchor.getBoundingClientRect(),w=box.offsetWidth,h=box.offsetHeight;
  box.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left))+'px';
  let top=r.bottom+8;
  if(top+h>window.innerHeight-8)top=Math.max(8,r.top-h-8);
  box.style.top=top+'px';floatClamp(box);
}
function makeFloatDraggable(box){
  const head=box.querySelector('.bible-float-head');if(!head)return;
  head.addEventListener('pointerdown',(e)=>{
    if(e.target.closest('.bible-float-x'))return;
    e.preventDefault();
    const dx=e.clientX-box.offsetLeft,dy=e.clientY-box.offsetTop;
    const move=(ev)=>{box.style.left=(ev.clientX-dx)+'px';box.style.top=(ev.clientY-dy)+'px';floatClamp(box);};
    const up=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);};
    document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  });
}
async function openBibleFloat(ref, anchor) {
  closeBibleFloat();
  const box = document.createElement('div');
  box.id = 'bibleFloat'; box.className = 'bible-float no-print'; box.setAttribute('role', 'dialog');
  box.innerHTML =
    '<div class="bible-float-head"><span>Pasaje bíblico citado</span>' +
    '<button type="button" class="bible-float-x" aria-label="Cerrar">×</button></div>' +
    '<div class="bible-float-strip"><img src="img/sesion-vymc.jpg" alt="">' +
    '<div class="bible-float-titles"><a class="bible-float-title" target="_blank" rel="noopener" href="https://wol.jw.org/es/wol/l/r4/lp-s?q=' + encodeURIComponent(ref) + '">' + esc(ref) + ' ›</a>' +
    '</div>' +
    '<button type="button" class="bible-float-play" aria-label="Escuchar audio original" hidden>▶</button></div>' +
    '<div class="bible-float-body"><p class="bible-float-loading">Cargando texto…</p></div>';
  document.body.appendChild(box);
  floatPlace(box, anchor);
  box.querySelector('.bible-float-x').addEventListener('click', closeBibleFloat);
  setTimeout(() => document.addEventListener('pointerdown', bibleOutside, true), 0);
  makeFloatDraggable(box);
  try {
    const res = await fetch('api/texto?q=' + encodeURIComponent(ref));
    if (!res.ok) throw new Error('texto');
    const data = await res.json();
    const body = box.querySelector('.bible-float-body');
    body.innerHTML = (data.verses && data.verses.length)
      ? data.verses.map((v) => '<p><strong class="bible-vnum">' + esc(v.n || '') + '</strong> ' + esc(v.text) + '</p>').join('')
      : '<p>' + esc(data.text || '') + '</p>';
    floatClamp(box);
    if (data.url) box.querySelector('.bible-float-title').href = data.url;
    if (data.audio && data.audio.url) {
      const play = box.querySelector('.bible-float-play');
      play.hidden = false;
      play.addEventListener('click', () => playBibleAudio(data.audio, play));
    }
  } catch (e) {
    const body = box.querySelector('.bible-float-body');
    if (body) body.innerHTML = '<p>No se pudo cargar el texto ahora.</p>';
  }
}
document.addEventListener('click', (e) => {
  const ref = e.target.closest && e.target.closest('.bible-ref');
  if (ref) { e.preventDefault(); openBibleFloat(ref.dataset.bibleRef, ref); }
});

/* v38 referencias a publicaciones e internas, ventana flotante; subrayados libro */
const PUB_REFS={
 'od cap. 8 párr. 8':{titulo:'Ministros de las buenas noticias, capítulo 8',pub:'Organizados para hacer la voluntad de Jehová (od)',url:'https://wol.jw.org/es/wol/pc/r4/lp-s/1201038/0/0',parrafos:["8 El coordinador encargará a dos ancianos (uno de ellos del comité de servicio) que hablen con el publicador y su estudiante. En las congregaciones con pocos ancianos, podrá encargarles esta tarea a un anciano y a un siervo ministerial capaz. Estos procurarán atenderla lo antes posible. Por ejemplo, si el coordinador les informa en una reunión de congregación, tal vez podrían reunirse con el publicador y su estudiante al finalizar esta. El ambiente de la conversación debe ser agradable y cordial. Antes de aprobar que el estudiante sea publicador no bautizado, se asegurarán de lo siguiente:", "1) El estudiante cree que la Biblia es la Palabra inspirada de Dios ( 2 Tim. 3:16 ).", "2) Conoce y acepta las enseñanzas básicas de la Biblia. Basa sus respuestas en las Escrituras y no en enseñanzas religiosas falsas ni en ideas personales ( Mat. 7:21-23; 2 Tim. 2:15 ).", "3) Obedece el mandato bíblico de asistir a las reuniones con el pueblo de Jehová si le resulta posible hacerlo ( Sal. 122:1; Heb. 10:24, 25 ).", "4) Conoce y obedece lo que la Biblia enseña sobre el adulterio, la poligamia, la homosexualidad y otras formas de inmoralidad sexual. Si vive con una persona del sexo opuesto con la que mantiene relaciones sexuales, debe estar legalmente casado ( Mat. 19:9; 1 Cor. 6:9, 10; 1 Tim. 3:2, 12; Heb. 13:4 ).", "5) Obedece el mandato bíblico sobre la borrachera. No consume sin razones médicas sustancias naturales o sintéticas que sean adictivas o que alteren la mente ( 2 Cor. 7:1; Efes. 5:18; 1 Ped. 4:3, 4 ).", "6) Comprende lo importante que es no tener malas compañías ( 1 Cor. 15:33 ).", "7) Ha cortado toda relación con cualquier organización religiosa falsa a la que haya pertenecido. Ya no asiste a sus servicios religiosos ni apoya sus actividades ( 2 Cor. 6:14-18; Apoc. 18:4 ).", "8) No se mete en política ( Juan 6:15; 15:19; Sant. 1:27 ).", "9) Mantiene la neutralidad en los conflictos entre las naciones ( Is. 2:4 ).", "10) Desea de verdad ser testigo de Jehová ( Sal. 110:3 ).", "9 Si los ancianos no están seguros de la opinión del estudiante sobre alguno de estos puntos, deben preguntarle lo que piensa. Podrían hacerlo analizando con él los textos citados. Es importante que comprenda que la vida de quienes predican con los testigos de Jehová debe regirse por las normas bíblicas. Sus comentarios permitirán a los ancianos determinar si comprende qué se espera de él y si llena los requisitos a un grado razonable."]},
 'km 5/97 pág. 2':{titulo:'Sección de preguntas',pub:'Nuestro Ministerio del Reino, mayo de 1997, página 2',url:'https://wol.jw.org/es/wol/pc/r4/lp-s/1201038/3/0',parrafos:["Sección de preguntas", "◼ ¿Qué precauciones debemos tomar cuando nos hallamos con personas del sexo opuesto en el ministerio?", "Tenemos motivos para creer que nuestros hermanos y hermanas tienen el firme propósito de regir su conducta por la más elevada norma moral. Sin embargo, vivimos en un mundo sucio y permisivo, con pocas restricciones morales. Aunque tengamos la mejor intención, debemos estar alerta constantemente para no causar oprobio ni involucrarnos en un acto incorrecto. Esto incluye ser cuidadosos mientras participamos en el ministerio.", "En el servicio del campo a menudo encontramos personas del sexo opuesto que, al parecer, muestran sincero interés en la verdad. Si estamos solos y no hay nadie más en la casa, es mejor dar el testimonio en la puerta, en vez de entrar. En caso de que exista interés, podemos volver acompañados de otro publicador o cuando haya otras personas en la casa. Si esto no es posible, sería prudente encomendar la revisita a un publicador del mismo sexo que el amo de casa. Este principio es igualmente aplicable al dirigir estudios con alguien del sexo contrario. ( Mat. 10:16 .)", "Hay que tener cuidado al escoger un compañero para trabajar en el ministerio. Si bien en ocasiones los publicadores de distinto sexo pueden trabajar juntos, es mejor hacerlo cuando estén en grupo. Por lo general, no es sabio, ni siquiera en el ministerio, pasar tiempo solos con alguien del sexo opuesto que no sea nuestro cónyuge. Por lo tanto, el hermano encargado del grupo debe usar buen juicio al asignar a los publicadores, incluidos los adolescentes, para que trabajen juntos.", "Al mostrar buen juicio en todo tiempo evitaremos ‘dar causa alguna para tropiezo’, ya sea de nosotros mismos o de los demás. ( 2 Cor. 6:3 .)"]},
 'w23.04 pág. 24, recuadro':{titulo:'Animémonos unos a otros en las reuniones',pub:'La Atalaya, abril de 2023, página 24, recuadro',url:'https://wol.jw.org/es/wol/pc/r4/lp-s/1201038/6/0',parrafos:["Si usted dirige una parte de la reunión con preguntas y respuestas, intente que respondan tantos como sea posible. ¿Cómo puede lograr eso?", "No hable mucho. Sus palabras de introducción y conclusión deben ser breves. Y, durante el estudio, haga solo unos pocos comentarios cuando sea necesario y oportuno. e No tiene que introducir cada párrafo antes de su lectura.", "Después de leer la pregunta, haga una pausa para que más hermanos tengan tiempo de levantar la mano. No les vuelva a dar comentario a quienes ya han participado si los que todavía no lo han hecho alzan la mano. Recuerde que hasta los hermanos maduros se pueden desanimar si se les pasa por alto muchas veces.", "No diga: “Estoy buscando manos nuevas” o “¿Quién no ha comentado todavía?”.", "Si le toca dirigir una sección con preguntas y respuestas en la parte final de la reunión de entre semana, trate de recordar quiénes han comentado antes en la reunión para darles a otros la oportunidad de participar.", "Esté pendiente del tiempo. Si se demora demasiado en los primeros párrafos de una lección, luego tendrá que correr en la última parte del artículo, y muchos podrían quedarse sin comentar."]}
};
function linkifyPubRefs(root){
 if(!root||typeof document==='undefined')return;
 const re=/(od cap\.\s*8 párr\.\s*8|km 5\/97 pág\.\s*2|w23\.04 pág\.\s*24, recuadro|párrafos?\s+\d+(?:\s*[-–]\s*\d+)?(?:\s+y\s+\d+)?)/g;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentElement;if(!p||p.closest('button,select,input,textarea,a,.bible-ref,.pub-ref,#bibleFloat'))return NodeFilter.FILTER_REJECT;re.lastIndex=0;return re.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{const frag=document.createDocumentFragment();let last=0,m;re.lastIndex=0;
  while((m=re.exec(node.nodeValue))){if(m.index>last)frag.appendChild(document.createTextNode(node.nodeValue.slice(last,m.index)));
   const b=document.createElement('button');b.type='button';b.className='pub-ref';b.dataset.pubRef=m[0].replace(/\s+/g,' ');b.textContent=m[0];frag.appendChild(b);last=m.index+m[0].length;}
  if(last<node.nodeValue.length)frag.appendChild(document.createTextNode(node.nodeValue.slice(last)));
  node.parentNode.replaceChild(frag,node);});
}
function openPubFloat(ref,anchor){
 closeBibleFloat();
 const isPar=/^párrafos?/.test(ref);
 let info;
 if(isPar){const nums=[...ref.matchAll(/\d+/g)].map(x=>+x[0]);let list=[];if(nums.length===2&&/[-–]/.test(ref)){for(let n=nums[0];n<=nums[1];n++)list.push(n);}else list=nums;
  const vymc=SESIONES.find(s=>s.id==='vymc');const caps=libroCapitulos(vymc);const pars=[];
  list.forEach(n=>{caps.forEach(c=>{const i=n-(c.inicio||1);if(c.inicio&&i>=0&&i<c.parrafos.length)pars.push(c.parrafos[i].replace(/<[^>]+>/g,'').trim());});});
  info={titulo:'Instrucciones para la reunión Vida y Ministerio Cristianos',pub:'S-38 · '+ref,url:'https://wol.jw.org/es/wol/d/r4/lp-s/1201038',parrafos:pars,ir:list[0]};}
 else info=PUB_REFS[ref]||{titulo:ref,pub:'',url:'https://wol.jw.org/es/wol/l/r4/lp-s?q='+encodeURIComponent(ref),parrafos:[]};
 const box=document.createElement('div');box.id='bibleFloat';box.className='bible-float no-print';box.setAttribute('role','dialog');
 box.innerHTML='<div class="bible-float-head"><span>Referencias a publicaciones</span><button type="button" class="bible-float-x" aria-label="Cerrar">×</button></div>'+
 '<div class="bible-float-strip"><img src="img/vymc-instrucciones.jpg" alt=""><div class="bible-float-titles"><a class="bible-float-title" target="_blank" rel="noopener" href="'+info.url+'">'+esc(info.titulo)+' ›</a><span class="bible-float-pub">'+esc(info.pub)+'</span></div></div>'+
 '<div class="bible-float-body">'+(info.parrafos||[]).map(p=>'<p>'+esc(p)+'</p>').join('')+(info.ir?'<button type="button" class="btn libro-ir-par" data-ir-par="'+info.ir+'">Ir al párrafo '+info.ir+' ›</button>':'')+'</div>';
 document.body.appendChild(box);
 floatPlace(box,anchor);
 makeFloatDraggable(box);
 box.querySelector('.bible-float-x').addEventListener('click',closeBibleFloat);
 setTimeout(()=>document.addEventListener('pointerdown',bibleOutside,true),0);
}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.pub-ref');if(r){e.preventDefault();openPubFloat(r.dataset.pubRef,r);return;}
 const ir=e.target.closest&&e.target.closest('[data-ir-par]');if(ir){const n=+ir.dataset.irPar;closeBibleFloat();uiLibro='vymc';uiLibroCap=n<=15?1:2;renderAll();setTimeout(()=>{const t=document.getElementById('libro-p-'+(n-(n<=15?1:16)));if(t)t.scrollIntoView({behavior:'smooth',block:'start'});},60);}});
/* Subrayados como JW Library/JW Notes: seleccionar texto en el libro.
   v40: barra debajo de la selección (no choca con la barra nativa de
   Android), tocar un color no pierde la selección, abarca varios
   párrafos, tocar un subrayado permite cambiar color o quitarlo, y se
   guarda limpio (sin botones de referencias) para volver tal cual. */
function libroMarks(){try{return JSON.parse(localStorage.getItem('programaLibroSubrayados')||'{}');}catch(e){return{};}}
function libroSaveMarks(marks){try{localStorage.setItem('programaLibroSubrayados',JSON.stringify(marks));}catch(e){}}
function libroCleanHTML(par){
 const clone=par.cloneNode(true);
 clone.querySelectorAll('button.bible-ref,button.pub-ref').forEach(b=>b.replaceWith(document.createTextNode(b.textContent)));
 return clone.innerHTML;
}
function libroPersistPar(par,marks){
 if(par.querySelector('mark.libro-mark'))marks[par.dataset.libroKey]=libroCleanHTML(par);
 else delete marks[par.dataset.libroKey];
}
function restoreLibroMarks(root){
 const marks=libroMarks();let changed=false;
 root.querySelectorAll('.libro-par[data-libro-key]').forEach(p=>{
  const saved=marks[p.dataset.libroKey];if(!saved)return;
  const tmp=document.createElement('div');tmp.innerHTML=saved;
  const norm=t=>t.replace(/\s+/g,' ').trim();
  if(norm(tmp.textContent)===norm(p.textContent))p.innerHTML=saved;
  else{delete marks[p.dataset.libroKey];changed=true;}
 });
 if(changed)libroSaveMarks(marks);
}
let libroSelRange=null,libroSelTimer=null,libroBarForMark=null;
function libroHideMarkBar(){const bar=document.getElementById('libroMarkBar');if(bar)bar.remove();libroSelRange=null;libroBarForMark=null;}
function libroShowMarkBar(rect){
 let bar=document.getElementById('libroMarkBar');
 if(!bar){
  bar=document.createElement('div');bar.id='libroMarkBar';bar.className='libro-mark-bar no-print';
  bar.innerHTML='<span>Subrayar</span>'+['amarillo','verde','azul','rosa'].map(c=>'<button type="button" class="libro-mark-dot mark-'+c+'" data-libro-mark="'+c+'" aria-label="Subrayar '+c+'"></button>').join('')+'<button type="button" class="libro-mark-quitar" data-libro-mark="quitar">Quitar</button>';
  document.body.appendChild(bar);
  /* Aplicar al tocar, sin perder la selección del teléfono. */
  bar.addEventListener('pointerdown',e=>{
   const b=e.target.closest&&e.target.closest('[data-libro-mark]');
   e.preventDefault();e.stopPropagation();
   if(b)libroApplyMark(b.dataset.libroMark);
  });
 }
 const w=bar.offsetWidth,h=bar.offsetHeight;
 let top=rect.bottom+12;
 if(top+h>window.innerHeight-8)top=Math.max(8,rect.top-h-12);
 bar.style.left=Math.max(8,Math.min(window.innerWidth-w-8,rect.left+(rect.width-w)/2))+'px';
 bar.style.top=top+'px';
}
function libroParsInRange(range){
 return Array.from(document.querySelectorAll('.libro-par')).filter(p=>range.intersectsNode(p));
}
document.addEventListener('selectionchange',()=>{
 clearTimeout(libroSelTimer);
 libroSelTimer=setTimeout(()=>{
  const sel=window.getSelection();
  if(!sel||sel.isCollapsed||!sel.rangeCount){if(!libroBarForMark)libroHideMarkBar();return;}
  const range=sel.getRangeAt(0);
  if(!libroParsInRange(range).length){libroHideMarkBar();return;}
  libroBarForMark=null;
  libroSelRange=range.cloneRange();
  libroShowMarkBar(range.getBoundingClientRect());
 },280);
});
function libroUnwrapMark(mk){const p=mk.parentNode;while(mk.firstChild)p.insertBefore(mk.firstChild,mk);mk.remove();p.normalize();}
function libroWrapRangeInPar(range,par,color){
 const walker=document.createTreeWalker(par,NodeFilter.SHOW_TEXT,{acceptNode(n){
  if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  const el=n.parentElement;
  if(!el||el.closest('.libro-par-num,button'))return NodeFilter.FILTER_REJECT;
  return range.intersectsNode(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
 }});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  let start=node===range.startContainer?range.startOffset:0;
  let end=node===range.endContainer?range.endOffset:node.nodeValue.length;
  if(start>=end)return;
  if(end<node.nodeValue.length)node.splitText(end);
  const mid=start>0?node.splitText(start):node;
  const mk=document.createElement('mark');mk.className='libro-mark mark-'+color;
  mid.parentNode.insertBefore(mk,mid);mk.appendChild(mid);
 });
}
function libroApplyMark(color){
 const marks=libroMarks();const touched=new Set();
 if(libroBarForMark){
  const par=libroBarForMark.closest('.libro-par');if(!par){libroHideMarkBar();return;}
  if(color==='quitar')libroUnwrapMark(libroBarForMark);
  else libroBarForMark.className='libro-mark mark-'+color;
  touched.add(par);
 }else if(libroSelRange){
  const range=libroSelRange;
  libroParsInRange(range).forEach(par=>{
   par.querySelectorAll('mark.libro-mark').forEach(mk=>{if(range.intersectsNode(mk))libroUnwrapMark(mk);});
   if(color!=='quitar')libroWrapRangeInPar(range,par,color);
   touched.add(par);
  });
 }else return;
 touched.forEach(par=>{libroPersistPar(par,marks);linkifyBibleRefs(par);linkifyPubRefs(par);});
 libroSaveMarks(marks);
 libroHideMarkBar();
 const sel=window.getSelection();if(sel)sel.removeAllRanges();
}
/* Tocar un subrayado ya hecho: cambiar color o quitarlo. */
document.addEventListener('click',e=>{
 const mk=e.target.closest&&e.target.closest('mark.libro-mark');
 if(!mk||window.getSelection().toString())return;
 libroBarForMark=mk;libroSelRange=null;
 libroShowMarkBar(mk.getBoundingClientRect());
});


/* v44 ventana flotante de modificaciones: se mueve a cualquier lado
   arrastrando por la cinta de arriba; guarda su posición al cambiar
   categoría/grupo (renderAll) y queda dentro de la pantalla. */
function placeDbEditor(){
  const box=document.querySelector('.db-editor-float'); if(!box) return;
  if(dbEditPos){ box.style.left=dbEditPos.left+'px'; box.style.top=dbEditPos.top+'px'; }
  else { box.style.left=Math.max(8,(window.innerWidth-box.offsetWidth)/2)+'px';
         box.style.top=Math.max(8,Math.min(window.innerHeight-box.offsetHeight-8,90))+'px'; }
  floatClamp(box); dbEditPos={left:box.offsetLeft,top:box.offsetTop};
  const head=box.querySelector('.db-editor-head'); if(!head) return;
  head.addEventListener('pointerdown',(e)=>{
    if(e.target.closest('.db-editor-x')) return;
    e.preventDefault(); try{head.setPointerCapture(e.pointerId);}catch(_){}
    const dx=e.clientX-box.offsetLeft, dy=e.clientY-box.offsetTop;
    const move=(ev)=>{ box.style.left=(ev.clientX-dx)+'px'; box.style.top=(ev.clientY-dy)+'px';
      floatClamp(box); dbEditPos={left:box.offsetLeft,top:box.offsetTop}; };
    const up=()=>{ document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerup',up); document.removeEventListener('pointercancel',up); };
    document.addEventListener('pointermove',move);
    document.addEventListener('pointerup',up); document.addEventListener('pointercancel',up);
  });
}
/* v48 ventana flotante de agregar/categorías: bonita y movible a
   cualquier lado arrastrando por la cinta de arriba; conserva su
   posición al tocar una categoría (renderAll) y queda en pantalla. */
function placeDbAdd(){
  const box=document.querySelector('.db-add-float'); if(!box) return;
  if(dbAddPos){ box.style.left=dbAddPos.left+'px'; box.style.top=dbAddPos.top+'px'; }
  else { box.style.left=Math.max(8,(window.innerWidth-box.offsetWidth)/2)+'px';
         box.style.top=Math.max(8,Math.min(window.innerHeight-box.offsetHeight-8,90))+'px'; }
  floatClamp(box); dbAddPos={left:box.offsetLeft,top:box.offsetTop};
  const head=box.querySelector('.db-add-head'); if(!head) return;
  head.addEventListener('pointerdown',(e)=>{
    if(e.target.closest('.db-add-x')) return;
    e.preventDefault(); try{head.setPointerCapture(e.pointerId);}catch(_){}
    const dx=e.clientX-box.offsetLeft, dy=e.clientY-box.offsetTop;
    const move=(ev)=>{ box.style.left=(ev.clientX-dx)+'px'; box.style.top=(ev.clientY-dy)+'px';
      floatClamp(box); dbAddPos={left:box.offsetLeft,top:box.offsetTop}; };
    const up=()=>{ document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerup',up); document.removeEventListener('pointercancel',up); };
    document.addEventListener('pointermove',move);
    document.addEventListener('pointerup',up); document.addEventListener('pointercancel',up);
  });
}

/* Menú de 3 puntos (⋮) arriba a la derecha en todas las secciones de
   programación, para ir añadiendo funciones por sección. */
const FUNCIONES_PUNTOS = { inicio: [], secretario: [{ id: 'informes', label: 'Informes del grupo' }, { id: 'historial', label: 'Historial de informes' }], coordinador: [], sp: [{ id: 'sp-editar', label: 'Editar programa' }, { id: 'sp-auto', label: 'Asignar en automático' }, { id: 'sp-db', label: 'Base de datos' }, { id: 'sp-historial', label: 'Historial de semanas' }, { id: 'sp-temas', label: 'Tema visual del programa' }, { id: 'sp-pdf', label: 'Descargar PDF' }, { id: 'sp-png', label: 'Descargar PNG' }, { id: 'sp-compartir', label: 'Compartir programa' }], vymc: [], limpieza: [] };
const NOMBRES_SECCION = { inicio: 'Inicio', secretario: 'Secretario', coordinador: 'Coordinador', sp: 'SP', vymc: 'VYMC', limpieza: 'Limpieza' };
let puntosAbierto = false;
/* v95: «Deja el programa deslizable» — las tablas del Cartel Excel
   (entre semana y fin de semana) se deslizan juntas hacia los lados. */
document.addEventListener('scroll', (e) => {
  const t = e.target;
  if (!t || !t.classList || !t.classList.contains('sp-x-scroll')) return;
  document.querySelectorAll('.sp-x-scroll').forEach((s) => {
    if (s !== t && Math.abs(s.scrollLeft - t.scrollLeft) > 1) s.scrollLeft = t.scrollLeft;
  });
}, true);
function ensureDots() {
  const bar = document.querySelector('.topbar');
  if (!bar) return null;
  let wrap = document.getElementById('dotsWrap');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'dotsWrap'; wrap.className = 'dots-wrap';
    wrap.innerHTML = '<button id="btnDots" class="dots-btn" type="button" aria-label="Más opciones" aria-haspopup="menu">⋮</button>' +
      '<div id="dotsMenu" class="dots-menu" role="menu" hidden></div>';
    bar.appendChild(wrap);
  }
  return wrap;
}
function renderDots() {
  const wrap = ensureDots(); if (!wrap) return;
  const slot = document.getElementById('grupoDotsSlot') || document.getElementById('historialDotsSlot');
  const destino = slot || document.querySelector('.topbar');
  if (destino && wrap.parentNode !== destino) destino.appendChild(wrap);
  const visible = !uiLibro && Object.prototype.hasOwnProperty.call(FUNCIONES_PUNTOS, uiTab);
  wrap.style.display = visible ? '' : 'none';
  if (!visible) puntosAbierto = false;
  const menu = document.getElementById('dotsMenu');
  if (menu) {
    /* Informes e Historial viven en cada grupo, independientemente:
       fuera de un grupo no salen en el menú de Secretario. Dentro del
       grupo no se repite su número: ya se ve «Grupo N» en la tarjeta,
       así que el menú solo dice «Informes» e «Historial», sin encabezado. */
    const enGrupo = uiTab === 'secretario' && uiGroup >= 0 && !uiS21;
    const items = uiTab === 'secretario'
      ? (uiS21 && uiS21 !== 'lista' ? [
          { id: 's21-pdf', label: 'Descargar PDF' },
          { id: 's21-png', label: 'Descargar PNG' },
          { id: 's21-compartir', label: 'Compartir' }
        ] : enGrupo ? [
          { id: 'informes', label: 'Informes' },
          { id: 'historial', label: 'Historial' }
        ] : uiS21 ? [
          { id: 's21-todos-pdf', label: 'Descargar todos los S-21 (PDF)' }
        ] : [
          { id: 's21', label: 'Registro de publicadores (S-21)' }
        ])
      : (FUNCIONES_PUNTOS[uiTab] || []);
    menu.innerHTML = (enGrupo || uiTab === 'sp' || uiTab === 'secretario' ? '' : '<div class="dots-head">' + esc(NOMBRES_SECCION[uiTab] || '') + '</div>') +
      (items.length ? items.map((f) => '<button type="button" class="dots-item" data-puntos-fn="' + esc(f.id) + '">' + esc(f.label) + '</button>').join('')
        : '<div class="dots-empty">Próximamente</div>');
    menu.hidden = !puntosAbierto;
  }
}
function renderAll() {
  const el = document.getElementById('view');
  if (!el) return;
  el.innerHTML = uiLibro ? viewLibro() : (VIEWS[uiTab] || viewInicio)();
  document.body.classList.toggle('en-libro', !!uiLibro);
  document.body.classList.toggle('en-inicio', !uiLibro && uiTab === 'inicio'); /* v94: solo en Inicio la tuerca visible acompaña a los ⋮ */
  document.body.classList.toggle('en-grupo', !uiLibro && uiTab === 'secretario' && uiGroup >= 0 && !uiInformes && !uiHistorial && !uiS21);
  document.body.classList.toggle('en-historial', !uiLibro && uiTab === 'secretario' && !!uiHistorial);
  const gs = document.getElementById('guideStatus');
  if (gs) { gs.hidden = true; gs.textContent = ''; }
  const gear = document.getElementById('btnGear');
  if (gear) gear.style.display = (!uiLibro && uiTab === 'inicio') ? '' : 'none';
  renderDots();
  restoreLibroMarks(el); linkifyBibleRefs(el); linkifyPubRefs(el); placeDbEditor(); placeDbAdd();
  document.querySelectorAll('.bottom-nav button').forEach((b) => b.classList.toggle('active', b.dataset.tab === uiTab));
  const cfgCong = document.getElementById('cfgCong');
  if (cfgCong) cfgCong.addEventListener('change', (e) => { state.congregation = e.target.value.trim() || 'Pueblo Nuevo'; save(); renderAll(); });
  const cfgStart = document.getElementById('cfgStart');
  if (cfgStart) cfgStart.addEventListener('change', (e) => { state.viewOpts.start = e.target.value || '19:30'; save(); renderAll(); });
  const dbSearch = document.getElementById('dbSearch');
  if (dbSearch) dbSearch.addEventListener('input', (e) => { dbQuery = e.target.value; const pos = e.target.selectionStart; renderAll(); const s = document.getElementById('dbSearch'); s.focus(); s.setSelectionRange(pos, pos); });
  const cfgFont = document.getElementById('cfgFont');
  if (cfgFont) cfgFont.addEventListener('input', (e) => { state.uiFont = Number(e.target.value); save(); applyTheme(); });
  if (!uiLibro && uiTab === 'limpieza') { const act = document.querySelector('.limp-actual'); if (act) setTimeout(() => act.scrollIntoView({ block: 'center' }), 60); bindLimpieza(); }
  const backupFile = document.getElementById('backupFile');
  if (backupFile) backupFile.addEventListener('change', importBackup);
  const s21Search = document.getElementById('s21Search');
  if (s21Search) s21Search.addEventListener('input', (e) => { s21Query = e.target.value; const pos = e.target.selectionStart; renderAll(); const el2 = document.getElementById('s21Search'); if (el2) { el2.focus(); try { el2.setSelectionRange(pos, pos); } catch (err) {} } });
}
function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'programa-congregacion-copia.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function importBackup(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  file.text().then((txt) => {
    const datos = JSON.parse(txt);
    if (!datos || !Array.isArray(datos.programs) || !Array.isArray(datos.publishers)) throw new Error('formato');
    if (!confirm('¿Restaurar esta copia? Se reemplazan los datos de este teléfono.')) return;
    ensureSeedMembers(datos); applyRoles(datos); applyPrecursores(datos); ensureState(datos); applyGrupo6Informe(datos);
    state = datos; save(); renderAll();
    alert('Copia restaurada: ' + state.publishers.length + ' publicadores.');
  }).catch(() => alert('Ese archivo no es una copia válida.'));
}
function meetingCanvas(prog, start, includeTasks) {
  if (prog.template === 'vida') includeTasks = false; /* VYMC: cero tareas del Coordinador */
  /* PNG con el diseño elegido aplicado: cintas, cuadros y compacto. */
  const design = String(state.uiDesign || '1');
  const pal = {
    '1': { bg:'#ffffff', sheet:'#ffffff', ink:'#1d2521', head:'#0e4d3a', headInk:'#ffffff', border:'#ddd6c2', box:'#fffdf6', boxLine:'#ddd6c2', font:'sans-serif' },
    '2': { bg:'#eef2ec', sheet:'#fdfcf8', ink:'#1d2521', head:'#0e4d3a', headInk:'#ffffff', border:'#e6e0cd', box:'#ffffff', boxLine:'#e6e0cd', font:'sans-serif' },
    '3': { bg:'#ffffff', sheet:'#ffffff', ink:'#1d2521', head:'#0e4d3a', headInk:'#ffffff', border:'#0e6b7a', box:'#ffffff', boxLine:'#0e6b7a', font:'sans-serif' },
    '4': { bg:'#f3e8cf', sheet:'#fbf4df', ink:'#0e4d3a', head:'#0e4d3a', headInk:'#fbf4df', border:'#c9a227', box:'#f3e8cf', boxLine:'#d8c58a', font:'Georgia, serif' }
  }[design] || {};
  const colors = { 'Tesoros de la Biblia':'#0e6b7a', 'Seamos mejores maestros':'#a87b08', 'Nuestra vida cristiana':'#9c2b2b', 'Discurso público':'#0e6b7a', 'Estudio de La Atalaya':'#9c2b2b', 'Tareas y limpieza':'#5a665e', 'Apertura':'#5a665e', 'Cierre':'#5a665e' };
  const pres = prog.parts.find((x) => /^presidente/i.test(x.title));
  const presName = pres ? slotName(pres, 'personId') : '';
  const pair = (part, m, a) => [slotName(part, m), autoKind(prog, part) === 'maestros' ? slotName(part, a) : ''].filter(Boolean).join(' / ');
  const rows = [];
  let sec = '';
  let apertura = '';
  let mins = (() => { const q = startTime().split(':'); return (+q[0] || 19) * 60 + (+q[1] || 30); })();
  let skipNext = false;
  prog.parts.forEach((part, idx) => {
    if (skipNext) { skipNext = false; mins += part.minutes || 0; return; }
    if (prog.template === 'vida' && part.section === 'Tareas técnicas') return;
    if (/^presidente/i.test(part.title)) return;
    if (autoKind(prog, part) === 'estudio-lector') { mins += part.minutes || 0; return; }
    const time = fmtClock(mins); mins += part.minutes || 0;
    if (part.section === 'Apertura') {
      if (/cancion/.test(normName(part.title)) && /oracion/.test(normName(part.title)))
        apertura = time + '  ' + part.title + (part.minutes ? ' (' + part.minutes + ' mins.)' : '') + (presName ? ' · ' + presName : '');
      return;
    }
    if (part.section !== sec) {
      if (sec === 'Seamos mejores maestros') rows.push({ legend: true });
      sec = part.section; if (colors[sec]) rows.push({ ribbon: sec });
    }
    if (isSalaPart(part)) {
      const firstSala = !rows.some((r) => r.sala);
      rows.push({ time, title: part.title + (part.minutes ? ' (' + part.minutes + ' mins.)' : ''),
        aux: pair(part, 'auxPersonId', 'auxAssistantId'), main: pair(part, 'personId', 'assistantId'), sala: true,
        maestros: part.section === 'Seamos mejores maestros',
        auxPres: firstSala && prog.template === 'vida' ? (taskName(prog.consejeroTask || {}) || '—') : '' });
    } else if (autoKind(prog, part) === 'estudio-conductor') {
      const lector = prog.parts.find((x) => autoKind(prog, x) === 'estudio-lector');
      rows.push({ time, vida: true, title: part.title.replace(/\s*—\s*conductor\s*$/i, '').replace(/\s*\(\d+\s*mins?\.\)\s*$/i, '') + (part.minutes ? ' (' + part.minutes + ' mins.)' : ''),
        who: 'Conductor: ' + slotName(part, 'personId') + (lector && slotName(lector, 'personId') ? ' / Lector: ' + slotName(lector, 'personId') : '') });
    } else if (isPresidentTied(prog, part)) {
      let title = part.title, mm = part.minutes;
      const nx = prog.parts[idx + 1];
      if (/palabras de conclusion/.test(normName(part.title)) && nx && /cancion/.test(normName(nx.title)) && /oracion/.test(normName(nx.title))) {
        title = nx.title.replace(/ y oración.*$/i, '') + ' · Conclusión y oración';
        mm = (part.minutes || 0) + (nx.minutes || 0); skipNext = true;
      }
      rows.push({ time, vida: part.section === 'Cierre', title: title + (mm ? ' (' + mm + ' mins.)' : ''), who: presName });
    } else {
      rows.push({ time, vida: part.section === 'Nuestra vida cristiana' && !/cancion/i.test(normName(part.title)), title: part.title + (part.minutes ? ' (' + part.minutes + ' mins.)' : ''), who: /cancion/i.test(normName(part.title)) ? '' : pair(part, 'personId', 'assistantId') });
    }
  });
  if (includeTasks && prog.template === 'finde' && ((prog.tasks || []).length || (prog.cleaning || []).length)) {
    rows.push({ ribbon: 'Tareas y limpieza' });
    (prog.tasks || []).concat(prog.cleaning || []).forEach((t) =>
      rows.push({ time: '', vida: true, title: t.title, who: taskName(t) || (t.group ? 'Grupo ' + t.group : '') }));
  }
  const W = 1240, M = 44, inner = W - M * 2;
  const canvas = document.createElement('canvas'); canvas.width = W;
  const ctx = canvas.getContext('2d');
  const wrap = (txt, maxW, font) => {
    ctx.font = font;
    const words = String(txt || '').split(' ');
    const lines = []; let cur = '';
    words.forEach((w) => {
      const t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  };
  const fitHead = (txt, maxW, font) => { const t = String(txt || ''); const m = font.match(/(\d+(?:\.\d+)?)px/); let size = m ? parseFloat(m[1]) : 23; ctx.font = font; while (ctx.measureText(t).width > maxW && size > 14) { size -= 1; ctx.font = font.replace(m[0], size + 'px'); } return t; };
  rows.forEach((r) => { if (!r.ribbon && !r.legend) r.titleLines = wrap(r.title, r.sala || r.vida ? 355 : 500, '25px ' + pal.font); });
  const rowH = (r) => r.ribbon ? 34 : r.legend ? 26 : r.sala ? Math.max(r.maestros ? 78 : 104, 62 + 28 * (r.titleLines ? r.titleLines.length : 1)) + (r.auxPres ? 36 : 0) : Math.max(46, 30 * (r.titleLines ? r.titleLines.length : 1) + 16);
  const H = 196 + rows.reduce((a, r) => a + rowH(r), 0) + 56;
  canvas.height = H;
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = pal.sheet; rr(18, 18, W - 36, H - 36, design === '2' ? 26 : 12); ctx.fill();
  ctx.strokeStyle = pal.border; ctx.lineWidth = design === '4' ? 4 : 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  /* Encabezado */
  if (design === '3') { ctx.fillStyle = pal.head; rr(18, 18, W - 36, 150, 12); ctx.fill(); ctx.fillRect(18, 130, W - 36, 38);
    ctx.fillStyle = '#b8860b'; ctx.fillRect(18, 164, W - 36, 4); }
  if (design === '4') { ctx.fillStyle = '#c9a227';
    for (let ry = 70; ry < H - 40; ry += 92) { ctx.beginPath(); ctx.arc(34, ry, 7, 0, 7); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.stroke(); } }
  ctx.fillStyle = design === '3' ? pal.headInk : pal.head;
  ctx.font = 'bold 36px ' + pal.font;
  ctx.fillText(fitHead(congName().toUpperCase(), inner - 40, 'bold 36px ' + pal.font), M + (design === '4' ? 22 : 0), 58);
  ctx.font = 'bold 25px ' + pal.font;
  ctx.fillText(prog.template === 'finde' ? 'Programa para la reunión de fin de semana' : 'Programa para la reunión de entre semana', M + (design === '4' ? 22 : 0), 94);
  ctx.strokeStyle = design === '3' ? '#b8860b' : '#24302a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(M, 118); ctx.lineTo(W - M, 118); ctx.stroke();
  ctx.fillStyle = design === '3' ? pal.headInk : pal.ink;
  ctx.font = 'bold 23px ' + pal.font;
  ctx.fillText(fitHead((shortWeekLabel(start).replace('Semana del ', '') + (prog.reading ? '  |  ' + prog.reading.toUpperCase() : '')).toUpperCase(), inner, 'bold 23px ' + pal.font), M, 142);
  ctx.font = '23px ' + pal.font;
  ctx.fillText('Presidente:  ' + (presName || '—'), M, 176);
  if (apertura) { ctx.textAlign = 'right'; ctx.fillText(fitHead(apertura, inner - 430, '23px ' + pal.font), W - M, 176); ctx.textAlign = 'left'; }
  let y = 196;
  const fit = (txt, maxW, font) => { const t = String(txt || '—');
    const m = font.match(/(\d+(?:\.\d+)?)px/); let size = m ? parseFloat(m[1]) : 23;
    ctx.font = font;
    while (ctx.measureText(t).width > maxW && size > 15) { size -= 1; ctx.font = font.replace(m[0], size + 'px'); }
    return t; };
  rows.forEach((r) => {
    if (r.ribbon) {
      if (design === '4') {
        ctx.fillStyle = colors[r.ribbon]; ctx.font = 'bold 24px ' + pal.font;
        ctx.fillText(r.ribbon.toUpperCase(), M + 22, y + 18);
        ctx.strokeStyle = colors[r.ribbon]; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(M + 22, y + 32); ctx.lineTo(W - M, y + 32); ctx.stroke();
      } else {
        ctx.fillStyle = colors[r.ribbon];
        if (design === '2') { rr(M, y + 4, inner, 26, 13); ctx.fill(); } else ctx.fillRect(M - 26, y + 4, inner + 52, 26);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 18px ' + pal.font;
        ctx.fillText(r.ribbon.toUpperCase(), M + (design === '2' ? 16 : 0), y + 18);
      }
      y += 34; return;
    }
    if (r.legend) {
      ctx.fillStyle = '#6b7568'; ctx.font = '18px ' + pal.font; ctx.textAlign = 'right';
      ctx.fillText('Estudiante / Ayudante', W - M, y + 13); ctx.textAlign = 'left';
      y += 26; return;
    }
    ctx.fillStyle = '#5a665e'; ctx.font = '20px ' + pal.font;
    const presOff = r.auxPres ? 36 : 0;
    ctx.fillText(r.time || '', M + (design === '4' ? 22 : 0), y + presOff + (r.sala ? 40 : 24));
    ctx.fillStyle = pal.ink; ctx.font = '25px ' + pal.font;
    (r.titleLines || []).forEach((ln, li) => {
      ctx.fillText(ln, M + 122, y + presOff + (r.sala ? 40 + li * 28 : 24 + li * 30));
    });
    if (r.sala) {
      const bw = (inner - 500) / 2, bx = M + 482;
      const boxY = y + presOff + 6, boxH = rowH(r) - presOff - 12;
      if (r.auxPres) {
        /* Línea propia, por fuera de la cinta de la Lectura */
        ctx.fillStyle = '#0e6b7a'; ctx.font = 'bold 21px ' + pal.font;
        ctx.fillText(fit('Presidente de la sala auxiliar: ' + r.auxPres, inner - 482, 'bold 21px ' + pal.font), bx, y + 20);
      }
      [['Sala auxiliar', r.aux, bx], ['Auditorio principal', r.main, bx + bw + 18]].forEach(([h, who, x]) => {
        ctx.fillStyle = pal.box; rr(x, boxY, bw, boxH, 10); ctx.fill();
        ctx.strokeStyle = design === '4' ? pal.boxLine : '#0e6b7a'; ctx.lineWidth = 2; ctx.stroke();
        if (!r.maestros) {
          if (design === '4') {
            ctx.fillStyle = '#0e6b7a';
            ctx.fillText(fit(h, bw - 24, 'bold 19px ' + pal.font), x + 12, boxY + 18);
          } else {
            ctx.fillStyle = '#0e6b7a'; rr(x, boxY, bw, 30, 10); ctx.fill(); ctx.fillRect(x, boxY + 18, bw, 12);
            ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
            ctx.fillText(fit(h, bw - 20, 'bold 18px sans-serif'), x + bw / 2, boxY + 16); ctx.textAlign = 'left';
          }
        }
        ctx.fillStyle = '#14532d';
        wrap(who || '—', bw - 24, '600 22px ' + pal.font).forEach((ln, li) =>
          ctx.fillText(ln, x + 12, boxY + (r.maestros ? 26 : 52) + li * 26));
      });
    } else if (r.who) {
      if (r.vida && design !== '1') {
        const bx = M + 482, bw = inner - 482;
        ctx.fillStyle = pal.box; rr(bx, y + 6, bw, Math.max(40, rowH(r) - 12), 10); ctx.fill();
        ctx.strokeStyle = pal.boxLine; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#14532d';
        ctx.fillText(fit(r.who, bw - 24, '600 23px ' + pal.font), bx + 12, y + 26);
      } else {
        ctx.fillStyle = '#14532d'; ctx.textAlign = 'right';
        ctx.fillText(fit(r.who, 430, '600 24px ' + pal.font), W - M - 6, y + 23); ctx.textAlign = 'left';
      }
    }
    ctx.strokeStyle = design === '4' ? '#e3d3a3' : '#eee7d2'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(M, y + rowH(r) - 2); ctx.lineTo(W - M, y + rowH(r) - 2); ctx.stroke();
    y += rowH(r);
  });
  return canvas;
}
function meetingJobs(scope) {
  scope = scope || uiTab;
  const info = currentMonthInfo();
  const jobs = [];
  info.weeks.forEach((start) => {
    const { vida, finde } = monthWeekPrograms(fmtDate(start));
    /* Alcance cerrado por botón: VYMC solo entre semana, sin tareas del
       Coordinador; Coordinador solo fin de semana con tareas; Inicio
       ambas reuniones, cada una en su página/imagen separada. */
    if (scope === 'vymc') { if (vida) jobs.push([vida, start, false]); }
    else if (scope === 'coordinador') { if (finde) jobs.push([finde, start, true]); }
    else { if (vida) jobs.push([vida, start, false]); if (finde) jobs.push([finde, start, false]); }
  });
  return { info, jobs, scope };
}
function pngOneMeeting(prog, start, includeTasks) {
  const canvas = meetingCanvas(prog, start, includeTasks);
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = 'programa-' + fmtDate(start) + '-' + (prog.template === 'finde' ? 'fin-de-semana' : 'vida-y-ministerio') + '.png';
  a.click();
}
function pngMonth(scope) {
  const { jobs } = meetingJobs(scope);
  if (!jobs.length) { alert('Todavía no hay hojas cargadas en este mes.'); return; }
  jobs.forEach(([prog, start, tasks], i) => setTimeout(() => pngOneMeeting(prog, start, tasks), i * 450));
}
/* PDF directo al tocar, sin vista previa: cada reunión una página con
   el diseño elegido (la misma hoja del PNG, en imagen dentro del PDF). */
function pdfMonth(scope) {
  const { info, jobs, scope: sc } = meetingJobs(scope);
  if (!jobs.length) { alert('Todavía no hay hojas cargadas en este mes.'); return; }
  const pages = jobs.map(([prog, start, tasks]) => {
    const canvas = meetingCanvas(prog, start, tasks);
    const data = canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
    const bin = atob(data); const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return { w: canvas.width, h: canvas.height, bytes };
  });
  const enc = new TextEncoder();
  const chunks = []; let len = 0; const offsets = [];
  const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
  const obj = (n, body) => { offsets[n] = len; push(n + ' 0 obj\n'); if (typeof body === 'function') body(); else push(body); push('\nendobj\n'); };
  push('%PDF-1.4\n');
  const nPages = pages.length;
  const pageObj = (i) => 3 + i * 3, contentObj = (i) => 4 + i * 3, imageObj = (i) => 5 + i * 3;
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [' + pages.map((_, i) => pageObj(i) + ' 0 R').join(' ') + '] /Count ' + nPages + ' >>');
  pages.forEach((pg, i) => {
    const pw = 612, ph = Math.round(612 * pg.h / pg.w);
    obj(pageObj(i), '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im' + i + ' ' + imageObj(i) + ' 0 R >> >> /Contents ' + contentObj(i) + ' 0 R >>');
    const stream = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im' + i + ' Do Q';
    obj(contentObj(i), '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
    obj(imageObj(i), () => {
      push('<< /Type /XObject /Subtype /Image /Width ' + pg.w + ' /Height ' + pg.h +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.bytes.length + ' >>\nstream\n');
      push(pg.bytes); push('\nendstream');
    });
  });
  const xrefAt = len; const total = 3 + nPages * 3;
  push('xref\n0 ' + total + '\n0000000000 65535 f \n');
  for (let n = 1; n < total; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
  push('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF');
  const blob = new Blob(chunks, { type: 'application/pdf' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'programa-' + (info.key || 'mes') + (sc === 'vymc' ? '-vida-y-ministerio' : sc === 'coordinador' ? '-fin-de-semana' : '-ambas-reuniones') + '.pdf';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
document.addEventListener('click', (e) => {
  if (e.target.closest('#btnDots')) { puntosAbierto = !puntosAbierto; renderDots(); return; }
  const puntosFn = e.target.closest('[data-puntos-fn]');
  if (puntosFn) {
    puntosAbierto = false;
    if ((puntosFn.dataset.puntosFn === 'informes' || puntosFn.dataset.puntosFn === 'historial') && uiGroup >= 0) {
      uiInformeGrupo = uiGroup;
      uiInformes = puntosFn.dataset.puntosFn === 'informes';
      uiHistorial = puntosFn.dataset.puntosFn === 'historial';
      renderAll(); window.scrollTo(0, 0); navPush();
    } else if (puntosFn.dataset.puntosFn === 's21' && uiTab === 'secretario') {
      uiS21 = 'lista'; uiInformes = false; uiHistorial = false;
      renderAll(); window.scrollTo(0, 0); navPush();
    } else if (puntosFn.dataset.puntosFn === 's21-pdf') { renderDots(); s21PDF(); }
    else if (puntosFn.dataset.puntosFn === 's21-png') { renderDots(); s21PNG(); }
    else if (puntosFn.dataset.puntosFn === 's21-compartir') { renderDots(); s21Compartir(); }
    else if (puntosFn.dataset.puntosFn === 's21-todos-pdf') { renderDots(); s21TodosPDF(); }
    else if (puntosFn.dataset.puntosFn.indexOf('sp-') === 0 && uiTab === 'sp') { renderDots(); spMenuFn(puntosFn.dataset.puntosFn); }
    else renderDots();
    return;
  }
  const s21Open = e.target.closest('[data-s21-open]');
  if (s21Open) { uiS21 = s21Open.dataset.s21Open; if (!uiS21Anio) uiS21Anio = s21AnioActual(); renderAll(); window.scrollTo(0, 0); navPush(); return; }
  const histBtn = e.target.closest('[data-hist]');
  if (histBtn) {
    const hp = histBtn.dataset.hist.split(':');
    uiInformeMes = hp[0]; uiInformes = true; /* uiInformeGrupo queda: es el grupo abierto */
    renderAll(); window.scrollTo(0, 0); navPush(); return;
  }
  const infGrupo = e.target.closest('[data-inf-grupo]');
  if (infGrupo) { uiInformeGrupo = Number(infGrupo.dataset.infGrupo); renderAll(); return; }
  if (puntosAbierto && !e.target.closest('#dotsMenu')) { puntosAbierto = false; renderDots(); }
  const nav = e.target.closest('.bottom-nav button[data-tab]');
  if (nav) { uiTab = nav.dataset.tab; uiLibro = ''; uiLibroCap = -1; dbAddOpen=false; dbAddPos=null; uiInformes = false; uiHistorial = false; uiS21 = ''; spVista = ''; spPick = null; if (uiTab !== 'secretario') uiGroup = -1; renderAll(); window.scrollTo(0, 0); navPush(); return; }
  if (e.target.closest('#btnGear')) { uiTab = 'config'; uiLibro = ''; uiLibroCap = -1; renderAll(); window.scrollTo(0, 0); navPush(); return; }
  if (e.target.closest('[data-limpieza-open]')) { uiTab = 'limpieza'; uiLibro = ''; uiLibroCap = -1; renderAll(); navPush(); return; }
  const sesOpen = e.target.closest('[data-sesion-open]');
  if (sesOpen) { uiLibro = sesOpen.dataset.sesionOpen; uiLibroCap = -1; renderAll(); window.scrollTo(0, 0); navPush(); return; }
  if (e.target.closest('[data-libro-back]')) { navBackOr(() => { uiLibro = ''; uiLibroCap = -1; renderAll(); window.scrollTo(0, 0); }); return; }
  const capBtn = e.target.closest('[data-libro-cap]');
  if (capBtn) { uiLibroCap = Number(capBtn.dataset.libroCap); closeBibleFloat(); renderAll(); navPush(); window.scrollTo({top:0,behavior:'smooth'}); const ac=document.querySelector('.libro-chip.active'); if(ac)ac.scrollIntoView({inline:'center',block:'nearest'}); return; }
  if (e.target.closest('[data-libro-index]')) { uiLibroCap = -1; renderAll(); window.scrollTo(0, 0); navPush(); return; }
  const parBtn = e.target.closest('[data-libro-par]');
  if (parBtn) { document.querySelectorAll('[data-libro-par]').forEach(b=>b.classList.toggle('active',b===parBtn)); parBtn.scrollIntoView({inline:'center',block:'nearest'}); const t = document.getElementById('libro-p-' + parBtn.dataset.libroPar); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.classList.add('libro-par-flash'); setTimeout(()=>t.classList.remove('libro-par-flash'),1600);} return; }
  const catBtn = e.target.closest('[data-db-catbtn]');
  if (catBtn) {
    const i = catBtn.dataset.dbCatbtn.indexOf(':'); const pid = catBtn.dataset.dbCatbtn.slice(0,i); const c = catBtn.dataset.dbCatbtn.slice(i+1);
    const pub = state.publishers.find((x) => x.id === pid);
    if (pub) { pub.category = c; delete pub.puedeAsignaciones; pub.servicio = ''; pub.precursorRegular = false; pub.marked = false; if (c === 'Publicadoras') pub.sex = 'mujer'; else pub.sex = 'hombre'; pub.verified = true; save(); renderAll(); }
    return;
  }
  const newCatBtn = e.target.closest('[data-db-newcat]');
  if (newCatBtn) {
    const nameEl = document.getElementById('dbNewName'); if (nameEl) dbNewNameVal = nameEl.value;
    dbNewSel = newCatBtn.dataset.dbNewcat;
    if (DEFAULT_CATEGORIES.includes(dbNewSel)) dbNewBase = dbNewSel;
    renderAll(); return;
  }
  const servBtn = e.target.closest('[data-db-servicio]');
  if (servBtn) {
    const [pid, sid] = servBtn.dataset.dbServicio.split(':');
    const pub = state.publishers.find((x) => x.id === pid);
    if (pub) { pub.servicio = sid; pub.precursorRegular = sid === 'pre-reg'; pub.marked = pub.precursorRegular; save(); renderAll(); }
    return;
  }
  if (e.target.closest('[data-act="month-window"]')) {
    const w = document.getElementById('monthWindow'); if (w) w.hidden = !w.hidden; return;
  }
  const monthBtn = e.target.closest('[data-month]');
  if (monthBtn) { openMonth(monthBtn.dataset.month); return; }
  const cons = e.target.closest('[data-consejero]');
  if (cons) {
    const prog = state.programs.find((x) => x.id === cons.dataset.consejero);
    if (prog) openPicker({ prog, task: prog.consejeroTask, kind: 'tasks', field: 'personId' });
    return;
  }
  const groupOpen = e.target.closest('[data-group-open]');
  if (groupOpen) { uiGroup = Number(groupOpen.dataset.groupOpen); uiInformes = false; uiHistorial = false; uiS21 = ''; renderAll(); window.scrollTo(0,0); navPush(); return; }
  const groupLeader = e.target.closest('[data-group-leader]');
  if (groupLeader) { const [g, which] = groupLeader.dataset.groupLeader.split(':'); const task = state.groupLeaders[g] && state.groupLeaders[g][which]; if (task) openPicker({ prog: program(), task, kind: 'tasks', field: 'personId' }); return; }
  const mechPick = e.target.closest('[data-mech-pick]');
  if (mechPick) { const task = state.mechanicalTasks.find((t) => t.id === mechPick.dataset.mechPick); if (task) openPicker({ prog: program(), task, kind: 'tasks', field: 'personId' }); return; }
  const rolePick = e.target.closest('[data-role-pick]');
  if (rolePick) {
    const [key, id] = rolePick.dataset.rolePick.split(':');
    const task = (state.responsibilities[key] || []).find((t) => t.id === id);
    if (task) openPicker({ prog: program(), task, kind: 'tasks', field: 'personId' });
    return;
  }
  const roleAdd = e.target.closest('[data-role-add]');
  if (roleAdd) {
    const title = prompt('Nombre de la tarea:');
    if (title) { state.responsibilities[roleAdd.dataset.roleAdd].push(roleTask(title, '', 0)); save(); renderAll(); }
    return;
  }
  const roleDel = e.target.closest('[data-role-del]');
  if (roleDel) {
    const [key, id] = roleDel.dataset.roleDel.split(':');
    if (confirm('¿Borrar esta tarea?')) {
      state.responsibilities[key] = state.responsibilities[key].filter((t) => t.id !== id);
      save(); renderAll();
    }
    return;
  }
  if (e.target.closest('[data-db-edit-close]')) { dbEditId=''; dbEditPos=null; renderAll(); return; }
  const dbEdit = e.target.closest('[data-db-edit]');
  if (dbEdit) { const abrir = dbEditId !== dbEdit.dataset.dbEdit; dbEditId = abrir ? dbEdit.dataset.dbEdit : ''; if (abrir) { dbEditPos=null; dbAddOpen=false; dbAddPos=null; } renderAll(); return; }
  const dbDel = e.target.closest('[data-db-del]');
  if (dbDel) {
    const pub = state.publishers.find((p) => p.id === dbDel.dataset.dbDel);
    if (pub && confirm('¿Borrar a ' + pub.name + ' de la base de datos?')) {
      state.publishers = state.publishers.filter((p) => p.id !== pub.id);
      save(); renderAll();
    }
    return;
  }
  const designPick = e.target.closest('[data-design-pick]');
  if (designPick) { state.uiDesign = designPick.dataset.designPick; save(); applyTheme(); renderAll(); return; }
  const themePick = e.target.closest('[data-theme-pick]');
  if (themePick) { state.uiTheme = themePick.dataset.themePick; save(); applyTheme(); renderAll(); return; }
  const modePick = e.target.closest('[data-mode-pick]');
  if (modePick) { state.uiMode = modePick.dataset.modePick; save(); applyTheme(); renderAll(); return; }
  const grupoEstiloPick = e.target.closest('[data-grupo-estilo-pick]');
  if (grupoEstiloPick) { state.uiGrupoEstilo = grupoEstiloPick.dataset.grupoEstiloPick; save(); renderAll(); return; }
  const act = e.target.closest('[data-act]');
  if (!act) return;
  const a = act.dataset.act;
  if (a === 'auto-month') autoAssignGuideMonths([currentMonthInfo()], currentMonthInfo().label, act.dataset.scope).then(renderAll);
  else if (a === 'print-month') pdfMonth(act.dataset.scope);
  else if (a === 'png-month') pngMonth(act.dataset.scope);
  else if (a === 'open-db') { uiTab = 'secretario'; renderAll(); window.scrollTo(0, 0); navPush(); }
  else if (a === 'auto-sp') autoAssignSP();
  else if (a === 'informes-back') { navBackOr(() => { uiInformes = false; renderAll(); window.scrollTo(0,0); }); }
  else if (a === 'historial-back') { navBackOr(() => { uiHistorial = false; renderAll(); window.scrollTo(0,0); }); }
  else if (a === 'inf-mes') {
    const m = /^(\d{4})-(\d{2})$/.exec(informeMesKey());
    const d = new Date(+m[1], +m[2] - 1 + Number(act.dataset.dir || 0), 15, 12);
    uiInformeMes = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    renderAll();
  }
  else if (a === 's21-back') { navBackOr(() => { uiS21 = uiS21 === 'lista' ? '' : 'lista'; renderAll(); window.scrollTo(0,0); }); }
  else if (a === 's21-anio') { uiS21Anio = s21Anio() + Number(act.dataset.dir || 0); renderAll(); navPush(); }
  else if (a === 's21-todos-pdf') { s21TodosPDF(); }
  else if (a === 'inf-pdf') informesPDF();
  else if (a === 'inf-png') informesPNG();
  else if (a === 'group-back') { navBackOr(() => { uiGroup = -1; uiInformes = false; uiHistorial = false; dbEditId=''; dbAddOpen=false; dbAddPos=null; renderAll(); window.scrollTo(0,0); }); }
  else if (a === 'db-add-open') { const nameEl = document.getElementById('dbNewName'); if (nameEl) dbNewNameVal = nameEl.value; dbAddOpen = true; dbAddPos = null; dbEditId=''; dbEditPos=null; renderAll(); }
  else if (a === 'db-add-close') { const nameEl = document.getElementById('dbNewName'); if (nameEl) dbNewNameVal = nameEl.value; dbAddOpen = false; dbAddPos = null; renderAll(); }
  else if (a === 'backup') exportBackup();
  else if (a === 'restore') { const f = document.getElementById('backupFile'); if (f) f.click(); }
  else if (a === 'db-add') {
    const name = document.getElementById('dbNewName').value.trim();
    if (!name) { alert('Escribe el nombre primero.'); return; }
    const esServicio = SERVICIOS.some((sv) => sv.id && sv.id === dbNewSel);
    state.publishers.push({ id: uid(), name, category: dbNewBase,
      group: act.dataset.group || '', sex: dbNewBase === 'Publicadoras' ? 'mujer' : 'hombre',
      ageGroup: '', servicio: esServicio ? dbNewSel : '',
      precursorRegular: dbNewSel === 'pre-reg', marked: dbNewSel === 'pre-reg', estado: dbNewEstado, verified: true });
    dbNewNameVal = ''; dbNewEstado = ''; dbAddOpen = false; dbAddPos = null;
    save(); renderAll();
  }
});
document.addEventListener('input', (e) => {
  const s21Inf = e.target.closest && e.target.closest('[data-s21-inf]');
  if (s21Inf && s21Inf.type !== 'checkbox') {
    const i = s21Inf.dataset.s21Inf.indexOf(':');
    const campo = s21Inf.dataset.s21Inf.slice(i + 1);
    const v = campo === 'n' ? s21Inf.value : (s21Inf.value === '' ? '' : Math.max(0, Math.floor(Number(s21Inf.value) || 0)));
    informeSetMes(uiS21, s21Inf.dataset.s21Inf.slice(0, i), campo, v);
    const tot = document.getElementById('s21Total');
    const pub = state.publishers.find((x) => x.id === uiS21);
    if (tot && pub) tot.textContent = s21TotalHoras(pub, s21Anio());
    return;
  }
  const s21Dato = e.target.closest && e.target.closest('[data-s21-dato]');
  if (s21Dato) { s21Datos(uiS21)[s21Dato.dataset.s21Dato] = s21Dato.value; save(); return; }
  const inf = e.target.closest && e.target.closest('[data-inf]');
  if (!inf || inf.type === 'checkbox') return;
  const i = inf.dataset.inf.indexOf(':');
  const campo = inf.dataset.inf.slice(i + 1);
  const v = campo === 'n' ? inf.value : (inf.value === '' ? '' : Math.max(0, Math.floor(Number(inf.value) || 0)));
  informeSet(inf.dataset.inf.slice(0, i), campo, v);
  const box = document.getElementById('infResumen');
  if (box) box.innerHTML = informesResumenHTML(groupMembers(uiInformeGrupo || ''));
});
document.addEventListener('change', (e) => {
  const s21InfC = e.target.closest && e.target.closest('[data-s21-inf]');
  if (s21InfC && s21InfC.type === 'checkbox') {
    const i = s21InfC.dataset.s21Inf.indexOf(':');
    informeSetMes(uiS21, s21InfC.dataset.s21Inf.slice(0, i), 'p', s21InfC.checked ? 1 : '');
    return;
  }
  const s21Aux = e.target.closest && e.target.closest('[data-s21-aux]');
  if (s21Aux) { s21Datos(uiS21).aux[s21Aux.dataset.s21Aux] = s21Aux.checked ? 1 : 0; save(); return; }
  const s21MarcaEl = e.target.closest && e.target.closest('[data-s21-marca]');
  if (s21MarcaEl) { s21Datos(uiS21).marcas[s21MarcaEl.dataset.s21Marca] = s21MarcaEl.checked; save(); return; }
  const s21Ungido = e.target.closest && e.target.closest('[data-s21-ungido]');
  if (s21Ungido) { s21Datos(uiS21).ungido = s21Ungido.dataset.s21Ungido === 'ungido' ? s21Ungido.checked : !s21Ungido.checked; save(); renderAll(); return; }
  const s21Sexo = e.target.closest && e.target.closest('[data-s21-sexo]');
  if (s21Sexo) {
    const pub = state.publishers.find((x) => x.id === uiS21);
    if (pub && s21Sexo.checked) {
      pub.sex = s21Sexo.dataset.s21Sexo;
      if (pub.category === 'Publicadoras' && pub.sex === 'hombre') pub.category = 'Publicadores';
      if (pub.category === 'Publicadores' && pub.sex === 'mujer') pub.category = 'Publicadoras';
      save();
    }
    renderAll(); return;
  }
  const inf = e.target.closest && e.target.closest('[data-inf]');
  if (inf && inf.type === 'checkbox') {
    const i = inf.dataset.inf.indexOf(':');
    informeSet(inf.dataset.inf.slice(0, i), 'p', inf.checked ? 1 : '');
    const box = document.getElementById('infResumen');
    if (box) box.innerHTML = informesResumenHTML(groupMembers(uiInformeGrupo || ''));
    return;
  }
  const done = e.target.closest('[data-role-done]');
  if (done) {
    const [key, id] = done.dataset.roleDone.split(':');
    const task = (state.responsibilities[key] || []).find((t) => t.id === id);
    if (task) { task.done = done.checked; save(); }
    return;
  }
  const cat = e.target.closest('[data-db-cat]');
  if (cat) { const p = state.publishers.find((x) => x.id === cat.dataset.dbCat); if (p) { p.category = cat.value; if (cat.value === 'Publicadoras') p.sex = 'mujer'; else if (cat.value === 'Publicadores' || cat.value === 'Ancianos' || cat.value === 'Siervos ministeriales') p.sex = 'hombre'; p.verified = true; save(); renderAll(); } return; }
  const prec = e.target.closest('[data-db-precursor]');
  if (prec) { const p = state.publishers.find((x) => x.id === prec.dataset.dbPrecursor); if (p) { p.precursorRegular = prec.value === 'si'; p.marked = p.precursorRegular; save(); renderAll(); } return; }
  const grp = e.target.closest('[data-db-group]');
  if (grp) { const p = state.publishers.find((x) => x.id === grp.dataset.dbGroup); if (p) { p.group = grp.value; uiGroup = grp.value ? Number(grp.value) : 0; save(); renderAll(); } return; }
  const nm = e.target.closest('[data-db-name]');
  if (nm) { const p = state.publishers.find((x) => x.id === nm.dataset.dbName); const v = nm.value.trim(); if (p && v) { p.name = v; save(); renderAll(); } return; }
  const newEst = e.target.closest('[data-db-newestado]');
  if (newEst) { const nameEl = document.getElementById('dbNewName'); if (nameEl) dbNewNameVal = nameEl.value; dbNewEstado = newEst.checked ? newEst.dataset.dbNewestado : ''; renderAll(); return; }
  const est = e.target.closest('[data-db-estado]');
  if (est) { const i = est.dataset.dbEstado.indexOf(':'); const p = state.publishers.find((x) => x.id === est.dataset.dbEstado.slice(0, i)); const v = est.dataset.dbEstado.slice(i + 1); if (p) { p.estado = est.checked ? v : ''; save(); renderAll(); } return; }
  const puede = e.target.closest('[data-db-puede]');
  if (puede) {
    const i = puede.dataset.dbPuede.indexOf(':');
    const p = state.publishers.find((x) => x.id === puede.dataset.dbPuede.slice(0, i));
    const aid = puede.dataset.dbPuede.slice(i + 1);
    if (p) {
      if (!Array.isArray(p.puedeAsignaciones))
        p.puedeAsignaciones = ASIGNACIONES_PUEDE.flatMap((g) => g.items.map(([id]) => id))
          .filter((id) => puedeDefault(p, id));
      if (puede.checked && !p.puedeAsignaciones.includes(aid)) p.puedeAsignaciones.push(aid);
      if (!puede.checked) p.puedeAsignaciones = p.puedeAsignaciones.filter((id) => id !== aid);
      /* Presidente marcado = puede presidir; ninguno marcado = no preside. */
      p.canPreside = ['vida-presidente','vida-presidente-aux','finde-presidente']
        .some((id) => p.puedeAsignaciones.includes(id));
      save();
    }
    return;
  }
  const pre = e.target.closest('[data-db-preside]');
  if (pre) { const p = state.publishers.find((x) => x.id === pre.dataset.dbPreside); if (p) { p.canPreside = pre.value !== 'no'; save(); renderAll(); } }
});
/* v22: si al abrir se limpiaron asignaciones viejas que rompían la norma
   (hermanas en el Discurso, ayudante en el Discurso), esos huecos no se
   quedan vacíos: se rellenan en automático respetando la rotación.
   Igual el presidente de la sala auxiliar si estaba vacío. */
function repairCleanedSlots() {
  const hist = usageHistory();
  let changed = false;
  state.programs.forEach((prog) => {
    if (!['vida','finde'].includes(prog.template)) return;
    const c = autoSlotCounts(prog);
    const hayAsignaciones = (prog.parts || []).some((part) => slotName(part, 'personId'));
    if (c.filled < c.total && hayAsignaciones) {
      assignProgramAuto(prog, hist, {});
      changed = true;
    }
  });
  if (changed) save();
  return changed;
}

/* ===== v93 SP: programa de predicación (2026-12-29) =====
   Solo SP. Secretario/Coordinador/VYMC/Inicio libros intactos.
   Datos nuevos en state.spPredicacion, sin borrar nada anterior;
   la copia de seguridad exporta todo state, así que incluye esto. */
let spSemanaKey = '';      /* '' = semana actual automática */
let spVista = '';          /* '' programa | editar | db | historial | temas */
let spPick = null;         /* {sec, idx, field} selector abierto */
const SP_ESTILOS = [
  { id: 'excel', nombre: '1 · Cartel Excel' },
  { id: 'tarjetas', nombre: '2 · Tarjetas por día' },
  { id: 'lista', nombre: '3 · Lista limpia' },
  { id: 'cuaderno', nombre: '4 · Cuaderno' },
  { id: 'tiempo', nombre: '5 · Línea de tiempo' },
  { id: 'bloques', nombre: '6 · Bloques con foto' }
];
function spSeedDb() {
  const capitan = ['Israel López','Hilario Miranda','Leví González','Ricardo Martínez','David Zárate','Raúl Morales','Mario Alarcón','Maynor Calero','Rodolfo Rosales','José Ramírez','Jadhiel López','Omar Munguía','Samuel Vega','Salvador Morales'];
  return {
    capitan,
    auxiliar: capitan.slice(0, 13),
    territorios: ['#1','#2','#3','#4','#5','#6','#7','#8','#9','#8 y 9','Predicación Informal','x'],
    salidas: ['Elvia Flores','Martínez Fuente','López Esquivel','Salón del Reino','Mario Alarcón','Omar Munguía','Calero Martínez','Ana García','Patricia García'],
    grupos: ['1 y 2','3 y 4','5 y 6','1 y 6','2 y 5','4 y 3','6 y 2','5 y 4','3 y 1','2 y 4','3 y 5'],
    dias: ['Martes','Miércoles','Jueves','Sábado','Domingo'],
    horas: ['9:00 A.M.','5:00 P.M.','11:00 A.M.']
  };
}
function spRow(dia, grupos, hora, territorio, salida, capitan, auxiliar) {
  return { id: uid(), dia, grupos: grupos || '', hora, territorio, salida, capitan, auxiliar };
}
function spSeedSemana() {
  return {
    entre: [
      spRow('Martes', '', '9:00 A.M.', '#3', 'Elvia Flores', 'Maynor Calero', 'X'),
      spRow('Miércoles', '', '9:00 A.M.', '#4', 'Elvia Flores', 'Ricardo Martínez', 'X'),
      spRow('Miércoles', '', '5:00 P.M.', 'Predicación Informal', 'Martínez Fuente', 'Ricardo Martínez', 'X'),
      spRow('Jueves', '', '9:00 A.M.', '#5', 'Elvia Flores', 'Leví González', 'X'),
      spRow('Jueves', '', '5:00 P.M.', 'Predicación Informal', 'Salón del Reino', 'Samuel Vega', 'X')
    ],
    finde: [
      spRow('Sábado', '1 y 6', '9:00 A.M.', '#9', 'Mario Alarcón', 'Mario Alarcón', 'X'),
      spRow('Sábado', '2 y 4', '9:00 A.M.', '#1', 'Salón del Reino', 'David Zárate', 'X'),
      spRow('Sábado', '3 y 5', '9:00 A.M.', '#5', 'Ana García', 'Isaías Vázquez', 'X'),
      spRow('Domingo', '', '11:00 A.M.', 'x', 'Salón del Reino', 'Omar Munguía', 'X')
    ]
  };
}
function ensureSPData(st) {
  if (!st.spPredicacion || typeof st.spPredicacion !== 'object') st.spPredicacion = {};
  const sp = st.spPredicacion;
  const seed = spSeedDb();
  if (!sp.db || typeof sp.db !== 'object') sp.db = seed;
  Object.keys(seed).forEach((k) => { if (!Array.isArray(sp.db[k])) sp.db[k] = seed[k]; });
  if (!sp.semanas || typeof sp.semanas !== 'object' || Array.isArray(sp.semanas)) sp.semanas = {};
  if (!sp.semanas['2026-12-28']) sp.semanas['2026-12-28'] = spSeedSemana();
  Object.keys(sp.semanas).forEach((k) => {
    const w = sp.semanas[k];
    if (!w || typeof w !== 'object') { delete sp.semanas[k]; return; }
    if (!Array.isArray(w.entre)) w.entre = [];
    if (!Array.isArray(w.finde)) w.finde = [];
  });
  if (!['excel','tarjetas','lista','cuaderno','tiempo','bloques'].includes(sp.estilo)) sp.estilo = 'excel';
  return sp;
}
function spData() { return ensureSPData(state); }
function spMondayOf(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  const dow = (x.getDay() + 6) % 7; /* lunes = 0 */
  x.setDate(x.getDate() - dow);
  return x;
}
function spCurrentKey() { return fmtDate(spMondayOf(new Date())); }
function spKey() { return spSemanaKey || spCurrentKey(); }
const SP_MESES = ['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'];
function spSemanaLabel(key) {
  const mon = parseDate(key); if (!mon) return '';
  const sun = addDays(mon, 6);
  if (mon.getMonth() === sun.getMonth() && mon.getFullYear() === sun.getFullYear())
    return 'SEMANA DEL ' + mon.getDate() + ' AL ' + sun.getDate() + ' DE ' + SP_MESES[sun.getMonth()] + ' ' + sun.getFullYear();
  if (mon.getFullYear() === sun.getFullYear())
    return 'SEMANA DEL ' + mon.getDate() + ' DE ' + SP_MESES[mon.getMonth()] + ' - ' + sun.getDate() + ' DE ' + SP_MESES[sun.getMonth()] + ' ' + sun.getFullYear();
  return 'SEMANA DEL ' + mon.getDate() + ' DE ' + SP_MESES[mon.getMonth()] + ' - ' + sun.getDate() + ' DE ' + SP_MESES[sun.getMonth()] + ' ' + sun.getFullYear();
}
function spCloneWeek(w, sinNombres) {
  const cp = (rows) => (rows || []).map((r) => Object.assign({}, r, {
    id: uid(),
    capitan: sinNombres ? 'X' : r.capitan,
    auxiliar: sinNombres ? 'X' : r.auxiliar
  }));
  return { entre: cp(w.entre), finde: cp(w.finde) };
}
/* Semana a mostrar: la guardada, o estructura copiada de la última
   guardada anterior (o la semilla) con capitán/auxiliar en X.
   No se guarda hasta editar, asignar o copiar. */
function spWeek(key) {
  const sp = spData();
  if (sp.semanas[key]) return sp.semanas[key];
  const keys = Object.keys(sp.semanas).sort();
  const prev = keys.filter((k) => k < key).pop() || keys[0];
  return spCloneWeek(sp.semanas[prev], true);
}
function spWeekSaved(key) {
  const sp = spData();
  if (!sp.semanas[key]) sp.semanas[key] = spWeek(key);
  return sp.semanas[key];
}
/* En predicación un capitán puede salir mañana y tarde el mismo
   día, como en el Excel. Sin marca roja ni aviso. */
function spCapHTML(w, r, sec, idx) {
  return '<button type="button" class="sp-name" data-sp-name="' + sec + ':' + idx + ':capitan">' +
    esc(r.capitan || 'X') + '</button>';
}
function spAuxHTML(r, sec, idx) {
  return '<button type="button" class="sp-name" data-sp-name="' + sec + ':' + idx + ':auxiliar">' + esc(r.auxiliar || 'X') + '</button>';
}
function spDiaLabel(sec, r) {
  if (sec === 'finde') return r.grupos ? r.dia + ' · ' + r.grupos : r.dia;
  return r.dia;
}
function spHeadHTML(key) {
  return '<div class="sp-head"><h2 class="sp-cong">CONGREGACIÓN PUEBLO NUEVO AUTOPAN</h2>' +
    '<p class="sp-lugar">LUGAR DE ENCUENTRO PARA EL SERVICIO DEL CAMPO.</p>' +
    '<div class="sp-semana"><button type="button" class="sp-arrow" data-sp-week="-1" aria-label="Semana anterior">‹</button>' +
    '<strong>' + esc(spSemanaLabel(key)) + '</strong>' +
    '<button type="button" class="sp-arrow" data-sp-week="1" aria-label="Semana siguiente">›</button></div></div>';
}
/* --- Estilo 1: Cartel Excel --- */
function spExcelHTML(w) {
  const tabla = (titulo, sec, rows, finde) => {
    let h = '<div class="sp-x-band">' + titulo + '</div><div class="sp-x-scroll"><table class="sp-x' + (finde ? ' sp-x-finde' : '') + '">';
    h += '<thead><tr><th class="sp-c1">' + (finde ? 'GRUPOS' : 'DÍA') + '</th><th class="sp-c2">HORA</th><th class="sp-c3">TERRITORIO</th><th class="sp-c4">SALIDA</th><th class="sp-c5">CAPITÁN</th><th class="sp-c6">AUXILIAR</th></tr></thead><tbody>';
    /* Celda del día UNIDA como el Excel: Miércoles/Jueves abarcan
       sus filas de mañana y tarde con rowspan, texto centrado. */
    rows.forEach((r, i) => {
      const tarde = /5:00\s*P/i.test(r.hora);
      const diaTxt = finde ? (r.grupos || r.dia) : r.dia;
      let diaCell = '';
      if (finde || i === 0 || rows[i - 1].dia !== r.dia) {
        let span = 1;
        if (!finde) while (i + span < rows.length && rows[i + span].dia === r.dia) span++;
        diaCell = '<td class="sp-x-dia sp-c1"' + (span > 1 ? ' rowspan="' + span + '"' : '') + '>' + esc(diaTxt) + '</td>';
      }
      h += '<tr>' + diaCell +
        '<td class="sp-c2' + (tarde ? ' sp-x-tarde' : '') + '">' + esc(r.hora) + '</td>' +
        '<td class="sp-x-terr sp-c3">' + esc(r.territorio) + '</td>' +
        '<td class="sp-c4' + (tarde ? ' sp-x-tarde' : '') + '">' + esc(r.salida) + '</td>' +
        '<td class="sp-x-cap sp-c5">' + spCapHTML(w, r, sec, i) + '</td>' +
        '<td class="sp-c6">' + spAuxHTML(r, sec, i) + '</td></tr>';
    });
    return h + '</tbody></table></div>';
  };
  /* Fin de semana: banda por día como el Excel (SÁBADO / DOMINGO). */
  let finde = '<div class="sp-x-band">PREDICACIÓN PARA EL FIN DE SEMANA</div>';
  ['Sábado', 'Domingo'].forEach((dia) => {
    const rows = w.finde.map((r, i) => ({ r, i })).filter((x) => x.r.dia === dia);
    if (!rows.length) return;
    finde += '<div class="sp-x-scroll"><table class="sp-x sp-x-finde"><thead><tr><th class="sp-x-diahead sp-c1">' + (dia === 'Sábado' ? 'SÁBADO<br>GRUPOS' : 'DOMINGO:') + '</th><th class="sp-c2">HORA</th><th class="sp-c3">TERRITORIO</th><th class="sp-c4">SALIDA</th><th class="sp-c5">CAPITÁN</th><th class="sp-c6">AUXILIAR</th></tr></thead><tbody>' +
      rows.map(({ r, i }) => '<tr><td class="sp-x-dia sp-c1">' + esc(r.grupos || '') + '</td><td class="sp-c2">' + esc(r.hora) + '</td><td class="sp-x-terr sp-c3">' + esc(r.territorio) + '</td><td class="sp-c4">' + esc(r.salida) + '</td><td class="sp-x-cap sp-c5">' + spCapHTML(w, r, 'finde', i) + '</td><td class="sp-c6">' + spAuxHTML(r, 'finde', i) + '</td></tr>').join('') +
      '</tbody></table></div>';
  });
  const otros = w.finde.map((r, i) => ({ r, i })).filter((x) => x.r.dia !== 'Sábado' && x.r.dia !== 'Domingo');
  if (otros.length) finde += tabla('', 'finde', otros.map((x) => x.r), true).replace('<div class="sp-x-band"></div>', '');
  return tabla('PREDICACIÓN ENTRE SEMANA', 'entre', w.entre, false) + finde;
}
/* --- Estilos 2,3,5,6: filas comunes con distinta forma --- */
const SP_COLORES = ['#0e7c86', '#2563eb', '#d97706', '#15803d', '#9333ea', '#be185d', '#0f766e', '#b45309', '#1d4ed8'];
function spFilas(w) {
  return w.entre.map((r, i) => ({ r, sec: 'entre', i, grupo: 'Predicación entre semana' }))
    .concat(w.finde.map((r, i) => ({ r, sec: 'finde', i,
      grupo: 'Predicación fin de semana · ' + (r.dia || 'Fin de semana') })));
}

/* v99: agrupar por día como la celda unida del Excel: Miércoles y
   Jueves una sola tarjeta/bloque con sus filas de mañana y tarde;
   Sábado un solo grupo con sus combinaciones, Domingo aparte. */
function spDiasAgrupados(w) {
  const secs = [{ grupo: 'Predicación entre semana', sec: 'entre', rows: w.entre.map((r, i) => ({ r, sec: 'entre', i })) }];
  ['Sábado', 'Domingo'].forEach((dia) => {
    const rows = w.finde.map((r, i) => ({ r, sec: 'finde', i })).filter((x) => x.r.dia === dia);
    if (rows.length) secs.push({ grupo: 'Predicación fin de semana · ' + dia, sec: 'finde', rows });
  });
  const otros = w.finde.map((r, i) => ({ r, sec: 'finde', i })).filter((x) => x.r.dia !== 'Sábado' && x.r.dia !== 'Domingo');
  if (otros.length) secs.push({ grupo: 'Predicación fin de semana', sec: 'finde', rows: otros });
  secs.forEach((sec) => {
    sec.dias = [];
    sec.rows.forEach((x) => {
      const last = sec.dias[sec.dias.length - 1];
      if (last && last.dia === x.r.dia) last.rows.push(x);
      else sec.dias.push({ dia: x.r.dia, rows: [x] });
    });
  });
  return secs;
}
function spSubTitulo(x) {
  /* En fin de semana el día ya va en el encabezado: solo grupos. */
  return x.sec === 'finde' && x.r.grupos ? 'Grupos ' + x.r.grupos : '';
}
/* v100: en temas sin columna TERRITORIO se etiqueta completo,
   para que quien vea el programa sepa que #3 es un territorio. */
function spTerritorioLabel(r) {
  const t = String(r.territorio || '');
  return (t.indexOf('#') === 0 || /^x$/i.test(t)) ? 'Territorio ' + t : 'Territorio: ' + t;
}
function spTarjetasHTML(w) {
  let h = '', n = 0;
  spDiasAgrupados(w).forEach((sec) => {
    h += '<h3 class="sp-sec-h">' + sec.grupo + '</h3>';
    sec.dias.forEach((d) => {
      const c = SP_COLORES[n++ % SP_COLORES.length];
      h += '<article class="sp-card" style="border-left-color:' + c + '">' +
        (sec.sec === 'entre' ? '<div class="sp-card-dia" style="color:' + c + '">' + esc(d.dia.toUpperCase()) + '</div>' : '');
      d.rows.forEach((x) => {
        const sub = spSubTitulo(x);
        h += '<div class="sp-card-sub">' +
          '<div class="sp-card-top"><strong class="sp-hora-grande">' + esc(x.r.hora) + '</strong>' +
          (sub ? '<span class="sp-card-grupos">' + esc(sub) + '</span>' : '') +
          '<span class="sp-chip" style="background:' + c + '">' + esc(spTerritorioLabel(x.r)) + '</span></div>' +
          '<div class="sp-card-datos">Salida: ' + esc(x.r.salida) + '<br>Capitán: ' + spCapHTML(w, x.r, x.sec, x.i) + ' · Auxiliar: ' + spAuxHTML(x.r, x.sec, x.i) + '</div></div>';
      });
      h += '</article>';
    });
  });
  return h;
}
function spListaHTML(w) {
  let h = '', n = 0;
  spDiasAgrupados(w).forEach((sec) => {
    h += '<h3 class="sp-sec-h sp-lista-h">' + sec.grupo + '</h3>';
    sec.dias.forEach((d) => {
      const c = SP_COLORES[n++ % SP_COLORES.length];
      h += '<div class="sp-lista-row" style="border-left-color:' + c + '">' + (sec.sec === 'entre' ? '<strong>' + esc(d.dia) + '</strong>' : '');
      d.rows.forEach((x) => {
        const sub = spSubTitulo(x);
        h += '<div class="sp-sub-fila"><div class="sp-lista-top"><span>' + esc(sub) + '</span><span class="sp-lista-hora">' + esc(x.r.hora) + '</span></div>' +
          '<div class="sp-lista-sub">' + esc(spTerritorioLabel(x.r)) + ' · Salida: ' + esc(x.r.salida) + '</div>' +
          '<div class="sp-lista-sub">Capitán: ' + spCapHTML(w, x.r, x.sec, x.i) + '&nbsp;&nbsp;Auxiliar: ' + spAuxHTML(x.r, x.sec, x.i) + '</div></div>';
      });
      h += '</div>';
    });
  });
  return h;
}
function spCuadernoHTML(w) {
  let h = '<div class="sp-cuaderno"><div class="sp-anillos" aria-hidden="true">' + '<span></span>'.repeat(14) + '</div><div class="sp-cuaderno-body">';
  spDiasAgrupados(w).forEach((sec) => {
    h += '<h3 class="sp-cuad-sec">' + sec.grupo + '</h3>';
    sec.dias.forEach((d) => {
      h += '<div class="sp-cuad-row">' + (sec.sec === 'entre' ? '<div class="sp-cuad-dia">' + esc(d.dia) + '</div>' : '');
      d.rows.forEach((x) => {
        const sub = spSubTitulo(x);
        h += '<div class="sp-sub-fila"><div><strong>' + esc(x.r.hora) + '</strong>' + (sub ? '&nbsp;&nbsp;' + esc(sub) : '') +
          '&nbsp;&nbsp;&nbsp;' + esc(spTerritorioLabel(x.r)) + '</div>' +
          '<div class="sp-cuad-sub">Salida: ' + esc(x.r.salida) + '</div>' +
          '<div>Capitán: ' + spCapHTML(w, x.r, x.sec, x.i) + '<span class="sp-cuad-aux">Auxiliar: ' + spAuxHTML(x.r, x.sec, x.i) + '</span></div></div>';
      });
      h += '</div>';
    });
  });
  return h + '</div></div>';
}
function spTiempoHTML(w) {
  let h = '', n = 0;
  spDiasAgrupados(w).forEach((sec) => {
    h += '<h3 class="sp-sec-h">' + sec.grupo + '</h3>';
    sec.dias.forEach((d) => {
      d.rows.forEach((x, ri) => {
        const c = SP_COLORES[n++ % SP_COLORES.length];
        const hora = x.r.hora.replace(/\s*(A\.M\.|P\.M\.)/i, '');
        const ampm = (/P\.M\./i.test(x.r.hora) ? 'P.M.' : 'A.M.');
        const sub = spSubTitulo(x);
        h += '<div class="sp-tiempo-row"><div class="sp-tiempo-circulo" style="background:' + c + '"><strong>' + esc(hora) + '</strong><small>' + ampm + '</small></div>' +
          '<div class="sp-tiempo-body">' + (ri === 0 && sec.sec === 'entre' ? '<strong>' + esc(d.dia) + '</strong>' : '') +
          (sub ? '<div class="sp-lista-sub"><strong>' + esc(sub) + '</strong></div>' : '') +
          '<div class="sp-lista-sub">' + esc(spTerritorioLabel(x.r)) + ' · Salida: ' + esc(x.r.salida) + '</div>' +
          '<div class="sp-lista-sub">Capitán: ' + spCapHTML(w, x.r, x.sec, x.i) + ' · Auxiliar: ' + spAuxHTML(x.r, x.sec, x.i) + '</div></div></div>';
      });
    });
  });
  return h;
}
function spBloquesHTML(w) {
  const fondos = ['#dff2e4', '#dbeafe', '#fdeeda', '#fde2ec', '#e6e2fb', '#d9f2ef'];
  let h = '<div class="sp-bloques-foto"><img src="img/informes-predican.jpg" alt=""></div>', n = 0;
  spDiasAgrupados(w).forEach((sec) => {
    h += '<h3 class="sp-sec-h">' + sec.grupo + '</h3>';
    sec.dias.forEach((d) => {
      h += '<div class="sp-bloque" style="background:' + fondos[n++ % fondos.length] + '">' + (sec.sec === 'entre' ? '<strong>' + esc(d.dia) + '</strong>' : '');
      d.rows.forEach((x) => {
        const sub = spSubTitulo(x);
        h += '<div class="sp-sub-fila"><div class="sp-lista-top"><span>' + esc(sub) + '</span><span>' + esc(x.r.hora) + '</span></div>' +
          '<div class="sp-lista-sub">' + esc(spTerritorioLabel(x.r)) + ' · Salida: ' + esc(x.r.salida) + '</div>' +
          '<div class="sp-lista-sub">Capitán: ' + spCapHTML(w, x.r, x.sec, x.i) + ' · Auxiliar: ' + spAuxHTML(x.r, x.sec, x.i) + '</div></div>';
      });
      h += '</div>';
    });
  });
  return h;
}
function spProgramaHTML(key, w) {
  const estilo = spData().estilo;
  const body = estilo === 'tarjetas' ? spTarjetasHTML(w)
    : estilo === 'lista' ? spListaHTML(w)
    : estilo === 'cuaderno' ? spCuadernoHTML(w)
    : estilo === 'tiempo' ? spTiempoHTML(w)
    : estilo === 'bloques' ? spBloquesHTML(w)
    : spExcelHTML(w);
  return '<div class="sp-programa sp-estilo-' + estilo + '">' + spHeadHTML(key) + body + '</div>';
}
/* --- Editar programa --- */
const SP_CAMPOS = [
  ['dia', 'Día', 'dias'], ['grupos', 'Grupos', 'grupos'], ['hora', 'Hora', 'horas'],
  ['territorio', 'Territorio', 'territorios'], ['salida', 'Salida', 'salidas'],
  ['capitan', 'Capitán', 'capitan'], ['auxiliar', 'Auxiliar', 'auxiliar']
];
function spEditarHTML(key, w) {
  const secHTML = (titulo, sec, rows) => '<h3 class="sp-sec-h">' + titulo + '</h3>' +
    rows.map((r, i) => '<div class="sp-edit-row">' +
      SP_CAMPOS.filter((c) => sec === 'finde' || c[0] !== 'grupos').map((c) =>
        '<button type="button" class="sp-edit-field" data-sp-pick="' + sec + ':' + i + ':' + c[0] + '"><small>' + c[1] + '</small>' + esc(r[c[0]] || 'X') + '</button>').join('') +
      '<button type="button" class="sp-edit-del" data-sp-del-row="' + sec + ':' + i + '" aria-label="Borrar fila">×</button></div>').join('') +
    '<button type="button" class="btn btn-small" data-sp-add-row="' + sec + '">+ Agregar fila</button>';
  return '<div class="sp-sub"><div class="sp-sub-top"><button type="button" class="grupo-back" data-sp-back>‹ Programa</button><h3>Editar programa</h3></div>' +
    '<p class="sp-sub-semana">' + esc(spSemanaLabel(key)) + '</p>' +
    secHTML('Predicación entre semana', 'entre', w.entre) +
    secHTML('Predicación fin de semana', 'finde', w.finde) + '</div>';
}
function spPickerHTML() {
  if (!spPick) return '';
  const campo = SP_CAMPOS.find((c) => c[0] === spPick.field);
  if (!campo) return '';
  const db = spData().db;
  let opciones = db[campo[2]].slice();
  if (spPick.field === 'capitan' || spPick.field === 'auxiliar' || spPick.field === 'grupos') opciones = ['X'].concat(opciones);
  const w = spWeek(spKey());
  const actual = w[spPick.sec][spPick.idx] ? w[spPick.sec][spPick.idx][spPick.field] : '';
  return '<div class="sp-picker-overlay" data-sp-pick-close><div class="sp-picker" role="dialog" aria-label="' + campo[1] + '">' +
    '<div class="sp-picker-head"><strong>' + campo[1] + '</strong><button type="button" class="sp-picker-x" data-sp-pick-close-btn aria-label="Cerrar">×</button></div>' +
    '<div class="sp-picker-list">' + opciones.map((o) =>
      '<button type="button" class="sp-picker-opt' + (o === actual ? ' active' : '') + '" data-sp-pick-val="' + esc(o) + '">' + esc(o) + (o === actual ? ' ✓' : '') + '</button>').join('') +
    '</div></div></div>';
}
/* --- Base de datos --- */
const SP_DB_SECCIONES = [
  ['capitan', 'Capitán'], ['auxiliar', 'Auxiliar'], ['territorios', 'Territorios'],
  ['salidas', 'Salidas'], ['grupos', 'Combinaciones de grupos'], ['dias', 'Días'], ['horas', 'Horas']
];
function spDbHTML() {
  const db = spData().db;
  return '<div class="sp-sub"><div class="sp-sub-top"><button type="button" class="grupo-back" data-sp-back>‹ Programa</button><h3>Base de datos</h3></div>' +
    SP_DB_SECCIONES.map(([k, titulo]) =>
      '<div class="card sp-db-card"><h3>' + titulo + ' <small>(' + db[k].length + ')</small></h3>' +
      '<div class="sp-db-list">' + db[k].map((v, i) =>
        '<span class="sp-db-item">' + esc(v) + '<button type="button" class="sp-db-del" data-sp-db-del="' + k + ':' + i + '" aria-label="Borrar ' + esc(v) + '">×</button></span>').join('') + '</div>' +
      '<div class="sp-db-add"><input type="text" id="spDbNew-' + k + '" placeholder="Agregar" autocomplete="off">' +
      '<button type="button" class="btn btn-small" data-sp-db-add="' + k + '">Agregar</button></div></div>').join('') + '</div>';
}
/* --- Historial --- */
function spHistorialHTML(key) {
  const sp = spData();
  const keys = Object.keys(sp.semanas).sort().reverse();
  return '<div class="sp-sub"><div class="sp-sub-top"><button type="button" class="grupo-back" data-sp-back>‹ Programa</button><h3>Historial de semanas</h3></div>' +
    keys.map((k) => {
      const w = sp.semanas[k];
      const caps = w.entre.concat(w.finde).map((r) => r.capitan).filter((c) => c && c !== 'X');
      return '<div class="card sp-hist-card"><button type="button" class="sp-hist-open" data-sp-hist-open="' + k + '">' +
        '<strong>' + esc(spSemanaLabel(k)) + '</strong>' +
        (k === key ? ' <span class="sp-hist-actual">Esta semana</span>' : '') +
        '<small>' + (caps.length ? esc(caps.join(' · ')) : 'Sin capitanes asignados') + '</small></button>' +
        (k !== key ? '<button type="button" class="btn btn-small" data-sp-hist-copy="' + k + '">Copiar a esta semana</button>' : '') +
        '</div>';
    }).join('') + '</div>';
}
/* --- Temas visuales --- */
function spTemasHTML() {
  const actual = spData().estilo;
  return '<div class="sp-sub"><div class="sp-sub-top"><button type="button" class="grupo-back" data-sp-back>‹ Programa</button><h3>Tema visual del programa</h3></div>' +
    '<div class="sp-temas">' + SP_ESTILOS.map((e) =>
      '<button type="button" class="sp-tema sp-tema-' + e.id + (e.id === actual ? ' active' : '') + '" data-sp-tema="' + e.id + '">' +
      '<span class="sp-tema-mini" aria-hidden="true"><i></i><i></i><i></i></span>' + esc(e.nombre) + (e.id === actual ? ' ✓' : '') + '</button>').join('') +
    '</div></div>';
}
function spViewHTML() {
  const key = spKey();
  const w = spWeek(key);
  let h;
  if (spVista === 'editar') h = spEditarHTML(key, w);
  else if (spVista === 'db') h = spDbHTML();
  else if (spVista === 'historial') h = spHistorialHTML(key);
  else if (spVista === 'temas') h = spTemasHTML();
  else h = spProgramaHTML(key, w);
  return h + spPickerHTML();
}
/* --- Asignar en automático --- */
function spAutoAsignar() {
  const key = spKey();
  const sp = spData();
  const w = spWeekSaved(key);
  const filas = w.entre.concat(w.finde);
  const pool = sp.db.capitan.slice();
  if (!pool.length) { alert('La base de datos de capitanes está vacía.'); return; }
  /* Capitanes de la semana anterior guardada: evitarlos si se puede. */
  const prevKey = Object.keys(sp.semanas).filter((k) => k < key).sort().pop();
  const prevCaps = new Set(prevKey ? sp.semanas[prevKey].entre.concat(sp.semanas[prevKey].finde).map((r) => r.capitan) : []);
  /* Rotación: el orden empieza en un punto distinto cada semana. */
  const mon = parseDate(key);
  const semanaNum = Math.floor(mon.getTime() / (7 * 24 * 3600 * 1000));
  const offset = ((semanaNum % pool.length) + pool.length) % pool.length;
  const orden = pool.slice(offset).concat(pool.slice(0, offset));
  const usados = new Set();
  const capPorDia = {};
  w.entre.forEach((r) => {
    /* Mañana y tarde del mismo día: mismo capitán, como el Excel. */
    if (!capPorDia[r.dia]) {
      capPorDia[r.dia] = orden.find((c) => !usados.has(c) && !prevCaps.has(c))
        || orden.find((c) => !usados.has(c))
        || orden[usados.size % orden.length];
      usados.add(capPorDia[r.dia]);
    }
    r.capitan = capPorDia[r.dia];
  });
  w.finde.forEach((r) => {
    let cand = orden.find((c) => !usados.has(c) && !prevCaps.has(c))
      || orden.find((c) => !usados.has(c))
      || orden[usados.size % orden.length];
    r.capitan = cand; usados.add(cand);
  });
  /* Auxiliar: X se respeta; si ya tenía nombre, rota sin repetir
     al capitán de su fila ni a otro auxiliar de la semana. */
  const auxPool = sp.db.auxiliar.slice();
  const auxUsados = new Set();
  filas.forEach((r) => {
    if (!r.auxiliar || r.auxiliar === 'X') { r.auxiliar = 'X'; return; }
    const cand = auxPool.find((c) => c !== r.capitan && !auxUsados.has(c))
      || auxPool.find((c) => c !== r.capitan) || 'X';
    r.auxiliar = cand; if (cand !== 'X') auxUsados.add(cand);
  });
  save(); renderAll();
  alert('Listo: capitanes asignados en automático para ' + spSemanaLabel(key).toLowerCase() + '.');
}
/* --- Canvas PDF/PNG/compartir --- */
function spTextoPrograma(key, w) {
  const lineas = ['CONGREGACIÓN PUEBLO NUEVO AUTOPAN', 'LUGAR DE ENCUENTRO PARA EL SERVICIO DEL CAMPO.', spSemanaLabel(key), ''];
  spDiasAgrupados(w).forEach((sec) => {
    lineas.push(sec.grupo.toUpperCase());
    sec.dias.forEach((d) => {
      if (sec.sec === 'entre') lineas.push(d.dia);
      d.rows.forEach((x) => {
        const sub = spSubTitulo(x);
        lineas.push('  ' + (sub ? sub + ' · ' : '') + x.r.hora + ' · ' + spTerritorioLabel(x.r) + ' · Salida: ' + x.r.salida + ' · Capitán: ' + x.r.capitan + ' · Auxiliar: ' + x.r.auxiliar);
      });
    });
    lineas.push('');
  });
  return lineas.join('\n').trim();
}
async function spCanvas() {
  const key = spKey(); const w = spWeek(key); const estilo = spData().estilo;
  const W = 1240, M = 48, inner = W - M * 2;
  const filas = spFilas(w);
  const canvas = document.createElement('canvas'); canvas.width = W;
  const ctx = canvas.getContext('2d');
  const wrap = (txt, maxW, font) => {
    ctx.font = font; const words = String(txt || '').split(' '); const lines = []; let cur = '';
    words.forEach((word) => { const t = cur ? cur + ' ' + word : word;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = word; } else cur = t; });
    if (cur) lines.push(cur); return lines.length ? lines : [''];
  };
  const rr = (x, y, ww, hh, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + ww, y, x + ww, y + hh, r); ctx.arcTo(x + ww, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + ww, y, r); ctx.closePath(); };
  const center = (txt, y, font, color) => { ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.fillText(txt, W / 2, y); ctx.textAlign = 'left'; };
  const capTxt = (r) => r.capitan;

  if (estilo === 'excel') {
    /* Columnas con HORA ancha: «9:00 A.M.» en una sola línea. */
    const cols = [150, 152, 218, 230, 240, 154];
    const rowH = (r) => Math.max(64, 34 * Math.max(
      wrap(r.territorio, cols[2] - 16, 'bold 27px sans-serif').length,
      wrap(r.salida, cols[3] - 16, '27px sans-serif').length,
      wrap(capTxt(r), cols[4] - 16, '27px sans-serif').length,
      wrap(r.auxiliar, cols[5] - 16, '27px sans-serif').length) + 22);
    /* Fin de semana separado como el Excel: tabla SÁBADO/GRUPOS y
       tabla DOMINGO, cada una con su encabezado. */
    const tablas = [{ band: 'PREDICACIÓN ENTRE SEMANA', head0: 'DÍA', sec: 'entre', rows: w.entre }];
    let bandFinde = true;
    ['Sábado', 'Domingo'].forEach((dia) => {
      const rows = w.finde.filter((r) => r.dia === dia);
      if (!rows.length) return;
      tablas.push({ band: bandFinde ? 'PREDICACIÓN PARA EL FIN DE SEMANA' : '',
        head0: dia === 'Sábado' ? 'SÁBADO' : 'DOMINGO:', head0sub: dia === 'Sábado' ? 'GRUPOS' : '',
        sec: 'finde', dia: dia, rows });
      bandFinde = false;
    });
    const otros = w.finde.filter((r) => r.dia !== 'Sábado' && r.dia !== 'Domingo');
    if (otros.length) tablas.push({ band: bandFinde ? 'PREDICACIÓN PARA EL FIN DE SEMANA' : '',
      head0: 'GRUPOS', sec: 'finde', rows: otros });
    let H = 210;
    tablas.forEach((t) => { H += (t.band ? 58 : 0) + 52 + t.rows.reduce((a, r) => a + rowH(r), 0); });
    H += 26 + 10;
    canvas.height = H;
    ctx.fillStyle = '#fdfaf2'; ctx.fillRect(0, 0, W, H);
    center('CONGREGACIÓN PUEBLO NUEVO AUTOPAN', 74, 'bold 42px sans-serif', '#173a6b');
    ctx.fillStyle = '#173a6b'; ctx.fillRect(M, 92, inner, 4);
    center('LUGAR DE ENCUENTRO PARA EL SERVICIO DEL CAMPO.', 134, 'bold 26px sans-serif', '#222');
    center(spSemanaLabel(key), 176, 'bold 30px sans-serif', '#173a6b');
    let y = 210;
    tablas.forEach((t) => {
      if (t.band) {
        if (t.sec === 'finde') y += 26;
        ctx.fillStyle = '#111'; ctx.fillRect(M, y, inner, 58);
        center(t.band, y + 40, 'bold 30px sans-serif', '#fff'); y += 58;
      }
      const heads = [t.head0, 'HORA', 'TERRITORIO', 'SALIDA', 'CAPITÁN', 'AUXILIAR'];
      let x = M;
      heads.forEach((hd, ci) => {
        const azul = t.sec === 'finde' && ci === 0;
        /* Fin de semana como el Excel: SÁBADO/GRUPOS y DOMINGO:
           azul oscuro; HORA..AUXILIAR celestes. Entre semana salmón. */
        ctx.fillStyle = azul ? '#1f4e79' : t.sec === 'finde' ? '#cfe3f5' : '#f0b294';
        ctx.fillRect(x, y, cols[ci], 52);
        ctx.strokeStyle = '#cbb9a6'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, cols[ci], 52);
        ctx.font = 'bold 24px sans-serif'; ctx.fillStyle = azul ? '#fff' : '#222';
        ctx.textAlign = 'center';
        if (ci === 0 && t.head0sub) {
          ctx.font = 'bold 22px sans-serif';
          ctx.fillText(hd, x + cols[ci] / 2, y + 23);
          ctx.fillText(t.head0sub, x + cols[ci] / 2, y + 46);
        } else ctx.fillText(hd, x + cols[ci] / 2, y + 35);
        ctx.textAlign = 'left';
        x += cols[ci];
      });
      y += 52;
      /* Celda del día UNIDA como el Excel (Miércoles/Jueves mañana
         y tarde): se dibuja una sola vez abarcando sus filas, sin
         línea horizontal intermedia en la columna DÍA. */
      const alturas = t.rows.map((r) => rowH(r));
      const diaSpan = {};
      if (t.sec === 'entre') t.rows.forEach((r, i) => {
        if (i > 0 && t.rows[i - 1].dia === r.dia) return;
        let n = 1, total = alturas[i];
        while (i + n < t.rows.length && t.rows[i + n].dia === r.dia) { total += alturas[i + n]; n++; }
        if (n > 1) diaSpan[i] = total;
      });
      t.rows.forEach((r, ri) => {
        const hh = alturas[ri]; const tarde = /5:00\s*P/i.test(r.hora);
        const diaTxt = t.sec === 'finde' ? (r.grupos || '') : r.dia;
        const vals = [diaTxt, r.hora, r.territorio, r.salida, capTxt(r), r.auxiliar];
        let cx = M;
        vals.forEach((v, ci) => {
          const unida = ci === 0 && t.sec === 'entre' && ri > 0 && t.rows[ri - 1].dia === r.dia;
          if (unida) { cx += cols[ci]; return; }
          const alto = ci === 0 && diaSpan[ri] ? diaSpan[ri] : hh;
          ctx.fillStyle = tarde && (ci === 1 || ci === 3) ? '#f07d00' : ci === 4 ? '#fbe3d3' : '#fff';
          ctx.fillRect(cx, y, cols[ci], alto);
          ctx.strokeStyle = '#cbb9a6'; ctx.lineWidth = 1.5; ctx.strokeRect(cx, y, cols[ci], alto);
          ctx.fillStyle = tarde && (ci === 1 || ci === 3) ? '#fff' : ci === 2 ? '#4b2ea6' : '#222';
          ctx.textAlign = 'center';
          if (ci === 1) {
            /* Hora siempre en una línea, letra ajustada a la columna. */
            let fs = 27;
            ctx.font = fs + 'px sans-serif';
            while (ctx.measureText(v).width > cols[ci] - 14 && fs > 18) { fs -= 1; ctx.font = fs + 'px sans-serif'; }
            ctx.fillText(v, cx + cols[ci] / 2, y + hh / 2 + 10);
          } else if (ci === 0) {
            /* Día en una línea centrado: «Miércoles» cabe completo
               en su celda unida, letra ajustada a la columna. */
            let fs = 24;
            ctx.font = 'bold ' + fs + 'px sans-serif';
            while (ctx.measureText(v).width > cols[ci] - 20 && fs > 18) { fs -= 1; ctx.font = 'bold ' + fs + 'px sans-serif'; }
            ctx.fillText(v, cx + cols[ci] / 2, y + alto / 2 + 10);
          } else {
            const font = (ci === 2 ? 'bold ' : '') + '27px sans-serif';
            ctx.font = font;
            const lines = wrap(v, cols[ci] - 16, font);
            lines.forEach((ln, li) => ctx.fillText(ln, cx + cols[ci] / 2, y + alto / 2 + 10 + (li - (lines.length - 1) / 2) * 34));
          }
          ctx.textAlign = 'left';
          cx += cols[ci];
        });
        y += hh;
      });
    });
    return canvas;
  }

  /* Demás estilos v99: agrupado por día como la celda unida del
     Excel. Miércoles/Jueves un solo bloque con mañana y tarde;
     Sábado un bloque con sus grupos, Domingo aparte. Sin chip
     truncado, sin territorio duplicado y sin tapar la salida. */
  const secs = spDiasAgrupados(w);
  const subH = estilo === 'tarjetas' ? 146 : estilo === 'tiempo' ? 152 : estilo === 'bloques' ? 122 : estilo === 'cuaderno' ? 142 : 114;
  const diaHeadH = estilo === 'tiempo' ? 0 : 52;
  let H = 250 + (estilo === 'bloques' ? 240 : 0) + 40;
  secs.forEach((sec) => {
    H += 78;
    sec.dias.forEach((d) => { H += (sec.sec === 'entre' ? diaHeadH : 0) + d.rows.length * subH + 18; });
  });
  canvas.height = H;
  const fondos = { tarjetas: '#eef3f8', lista: '#ffffff', cuaderno: '#fbf4df', tiempo: '#f4f6fb', bloques: '#fdfaf2' };
  ctx.fillStyle = fondos[estilo] || '#fff'; ctx.fillRect(0, 0, W, H);
  let y = 84;
  if (estilo === 'bloques') {
    try {
      const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = 'img/informes-predican.jpg'; setTimeout(rej, 2500); });
      ctx.save(); rr(M, 36, inner, 230, 24); ctx.clip();
      const sc = Math.max(inner / img.width, 230 / img.height);
      ctx.globalAlpha = 0.85;
      ctx.drawImage(img, M + (inner - img.width * sc) / 2, 36 + (230 - img.height * sc) / 2, img.width * sc, img.height * sc);
      ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(M, 36, inner, 230); ctx.restore();
    } catch (e) { /* sin foto, sigue igual */ }
    y = 330;
  }
  if (estilo === 'cuaderno') {
    ctx.strokeStyle = 'rgba(160,130,70,.35)'; ctx.lineWidth = 1.5;
    for (let ly = 120; ly < H - 30; ly += 46) { ctx.beginPath(); ctx.moveTo(110, ly); ctx.lineTo(W - M, ly); ctx.stroke(); }
    ctx.strokeStyle = '#a5823f'; ctx.lineWidth = 4;
    for (let ry = 110; ry < H - 60; ry += 150) { ctx.beginPath(); ctx.arc(56, ry, 24, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(80, ry); ctx.lineTo(112, ry); ctx.stroke(); }
  }
  const x0 = estilo === 'cuaderno' ? 140 : M;
  const wIn = W - x0 - M;
  const serif = estilo === 'cuaderno';
  center('CONGREGACIÓN PUEBLO NUEVO AUTOPAN', y, 'bold 40px ' + (serif ? 'Georgia, serif' : 'sans-serif'), estilo === 'cuaderno' ? '#33404f' : '#173a6b');
  center('LUGAR DE ENCUENTRO PARA EL SERVICIO DEL CAMPO.', y + 44, 'bold 24px sans-serif', '#333');
  center(spSemanaLabel(key), y + 88, 'bold 29px sans-serif', estilo === 'cuaderno' ? '#33404f' : '#173a6b');
  y += 130;
  const pastel = ['#dff2e4', '#dbeafe', '#fdeeda', '#fde2ec', '#e6e2fb', '#d9f2ef'];
  let n = 0;
  secs.forEach((sec) => {
    y += 14;
    if (estilo === 'cuaderno') {
      ctx.font = 'bold 36px Georgia, serif'; ctx.fillStyle = '#33404f';
      ctx.fillText(sec.grupo, x0, y + 36);
      ctx.fillStyle = '#c9a227'; ctx.fillRect(x0, y + 48, 420, 3);
    } else {
      ctx.font = 'bold 32px sans-serif'; ctx.fillStyle = '#173a6b';
      ctx.fillText(sec.grupo, x0, y + 36);
    }
    y += 64;
    sec.dias.forEach((d) => {
      const c = SP_COLORES[n % SP_COLORES.length];
      const headH = sec.sec === 'entre' ? diaHeadH : 0;
      const blockH = headH + d.rows.length * subH;
      if (estilo === 'tarjetas') {
        ctx.fillStyle = '#fff'; rr(x0, y, wIn, blockH, 22); ctx.fill();
        ctx.fillStyle = c; rr(x0, y, 16, blockH, 8); ctx.fill();
        ctx.font = 'bold 28px sans-serif'; ctx.fillStyle = c;
        if (sec.sec === 'entre') ctx.fillText(d.dia.toUpperCase(), x0 + 40, y + 40);
      } else if (estilo === 'lista') {
        ctx.fillStyle = c; ctx.fillRect(x0, y + 6, 8, blockH - 12);
        ctx.font = 'bold 33px sans-serif'; ctx.fillStyle = '#1d2521';
        if (sec.sec === 'entre') ctx.fillText(d.dia, x0 + 32, y + 40);
      } else if (estilo === 'cuaderno') {
        ctx.font = 'italic bold 37px Georgia, serif'; ctx.fillStyle = '#33404f';
        if (sec.sec === 'entre') { ctx.fillText(d.dia, x0, y + 40); ctx.fillStyle = '#c9a227'; ctx.fillRect(x0, y + 52, 260, 2.5); }
      } else if (estilo === 'bloques') {
        ctx.fillStyle = pastel[n % pastel.length]; rr(x0, y, wIn, blockH, 22); ctx.fill();
        ctx.font = 'bold 33px sans-serif'; ctx.fillStyle = '#1d3a2a';
        if (sec.sec === 'entre') ctx.fillText(d.dia, x0 + 32, y + 40);
      }
      let sy = y + headH;
      d.rows.forEach((x, ri) => {
        const r = x.r; const sub = spSubTitulo(x);
        const lineaTerr = spTerritorioLabel(r) + ' · Salida: ' + r.salida;
        const lineaCap = 'Capitán: ' + capTxt(r) + ' · Auxiliar: ' + r.auxiliar;
        if (ri > 0 && estilo !== 'tiempo') {
          ctx.strokeStyle = estilo === 'cuaderno' ? 'rgba(160,130,70,.4)' : '#e3e8ef'; ctx.lineWidth = 1.5;
          const lx = estilo === 'tarjetas' ? x0 + 40 : estilo === 'cuaderno' ? x0 : x0 + 32;
          ctx.beginPath(); ctx.moveTo(lx, sy + 2); ctx.lineTo(x0 + wIn - 24, sy + 2); ctx.stroke();
        }
        if (estilo === 'tarjetas') {
          /* Chip completo a la derecha; territorio SOLO en el chip. */
          ctx.font = 'bold 25px sans-serif';
          const chipTxt = spTerritorioLabel(r);
          const tw = ctx.measureText(chipTxt).width + 44;
          ctx.fillStyle = c; rr(x0 + wIn - tw - 24, sy + 14, tw, 46, 23); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
          ctx.fillText(chipTxt, x0 + wIn - tw / 2 - 24, sy + 46);
          ctx.textAlign = 'left';
          ctx.font = 'bold 42px sans-serif'; ctx.fillStyle = '#1d2521';
          ctx.fillText(r.hora, x0 + 40, sy + 52);
          if (sub) { ctx.font = 'bold 27px sans-serif'; ctx.fillStyle = '#444'; ctx.fillText(sub, x0 + 300, sy + 50); }
          ctx.font = '28px sans-serif'; ctx.fillStyle = '#333';
          ctx.fillText('Salida: ' + r.salida, x0 + 40, sy + 92);
          ctx.font = 'bold 28px sans-serif'; ctx.fillStyle = '#1d2521';
          ctx.fillText(lineaCap, x0 + 40, sy + 126);
        } else if (estilo === 'lista') {
          ctx.font = 'bold 30px sans-serif'; ctx.fillStyle = '#1a5fb4'; ctx.textAlign = 'right';
          ctx.fillText(r.hora, x0 + wIn, sy + 38); ctx.textAlign = 'left';
          if (sub) { ctx.font = 'bold 27px sans-serif'; ctx.fillStyle = '#333'; ctx.fillText(sub, x0 + 32, sy + 38); }
          ctx.font = '28px sans-serif'; ctx.fillStyle = '#444'; ctx.fillText(lineaTerr, x0 + 32, sy + 72);
          ctx.fillText(lineaCap, x0 + 32, sy + 102);
        } else if (estilo === 'cuaderno') {
          ctx.font = 'bold 30px sans-serif'; ctx.fillStyle = '#33404f';
          ctx.fillText(r.hora + (sub ? '    ' + sub : '') + '    ' + spTerritorioLabel(r), x0, sy + 42);
          ctx.font = '28px sans-serif'; ctx.fillStyle = '#5a6a78'; ctx.fillText('Salida: ' + r.salida, x0, sy + 80);
          ctx.fillStyle = '#33404f'; ctx.fillText('Capitán: ' + capTxt(r) + '        Auxiliar: ' + r.auxiliar, x0, sy + 116);
        } else if (estilo === 'tiempo') {
          const cc = SP_COLORES[(n + ri) % SP_COLORES.length];
          ctx.strokeStyle = '#c9d4e4'; ctx.lineWidth = 5;
          if (ri < d.rows.length - 1 || sec.dias.indexOf(d) < sec.dias.length - 1) { ctx.beginPath(); ctx.moveTo(x0 + 62, sy + 62); ctx.lineTo(x0 + 62, sy + subH + 62); ctx.stroke(); }
          ctx.fillStyle = cc; ctx.beginPath(); ctx.arc(x0 + 62, sy + 58, 56, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
          ctx.font = 'bold 33px sans-serif'; ctx.fillText(r.hora.replace(/\s*(A\.M\.|P\.M\.)/i, ''), x0 + 62, sy + 58);
          ctx.font = 'bold 21px sans-serif'; ctx.fillText(/P\.M\./i.test(r.hora) ? 'P.M.' : 'A.M.', x0 + 62, sy + 88);
          ctx.textAlign = 'left';
          let ty = sy + 34;
          if (ri === 0 && sec.sec === 'entre') { ctx.font = 'bold 34px sans-serif'; ctx.fillStyle = '#1d2521'; ctx.fillText(d.dia, x0 + 160, ty); ty += 38; }
          if (sub) { ctx.font = 'bold 27px sans-serif'; ctx.fillStyle = '#333'; ctx.fillText(sub, x0 + 160, ty); ty += 36; }
          ctx.font = '28px sans-serif'; ctx.fillStyle = '#444'; ctx.fillText(lineaTerr, x0 + 160, ty); ty += 36;
          ctx.font = 'bold 28px sans-serif'; ctx.fillStyle = '#1d2521'; ctx.fillText(lineaCap, x0 + 160, ty);
        } else { /* bloques */
          ctx.font = 'bold 30px sans-serif'; ctx.fillStyle = '#1d3a2a'; ctx.textAlign = 'right';
          ctx.fillText(r.hora, x0 + wIn - 32, sy + 38); ctx.textAlign = 'left';
          if (sub) { ctx.font = 'bold 27px sans-serif'; ctx.fillStyle = '#24302a'; ctx.fillText(sub, x0 + 32, sy + 38); }
          ctx.font = '28px sans-serif'; ctx.fillStyle = '#3c4a42'; ctx.fillText(lineaTerr, x0 + 32, sy + 72);
          ctx.fillText(lineaCap, x0 + 32, sy + 104);
        }
        sy += subH;
      });
      n++;
      y += blockH + 18;
    });
  });
  return canvas;
}
function spArchivo(ext) { return 'programa-predicacion-' + spKey() + '.' + ext; }
async function spPNG() {
  const a = document.createElement('a');
  a.href = (await spCanvas()).toDataURL('image/png');
  a.download = spArchivo('png');
  a.click();
}
async function spPDF() {
  const canvas = await spCanvas();
  const data = canvas.toDataURL('image/jpeg', 0.92).split(',')[1];
  const bin = atob(data); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const enc = new TextEncoder();
  const chunks = []; let len = 0; const offsets = [];
  const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
  const obj = (n, body) => { offsets[n] = len; push(n + ' 0 obj\n'); if (typeof body === 'function') body(); else push(body); push('\nendobj\n'); };
  push('%PDF-1.4\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  const pw = 612, ph = Math.round(612 * canvas.height / canvas.width);
  obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
  const stream = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
  obj(4, '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream');
  obj(5, () => {
    push('<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n');
    push(bytes); push('\nendstream');
  });
  const xrefAt = len;
  push('xref\n0 6\n0000000000 65535 f \n');
  for (let n = 1; n < 6; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
  push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(chunks, { type: 'application/pdf' }));
  a.download = spArchivo('pdf');
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function spCompartir() {
  const key = spKey(); const w = spWeek(key);
  const texto = spTextoPrograma(key, w);
  try {
    const canvas = await spCanvas();
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    if (blob && navigator.share && navigator.canShare) {
      const file = new File([blob], spArchivo('png'), { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Programa de predicación', text: texto }); return; }
    }
    if (navigator.share) { await navigator.share({ title: 'Programa de predicación', text: texto }); return; }
    throw new Error('sin compartir');
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    spPNG();
  }
}
/* --- Acciones del menú ⋮ de SP y clics propios --- */
function spMenuFn(id) {
  if (id === 'sp-editar') { spVista = 'editar'; renderAll(); window.scrollTo(0, 0); navPush(); }
  else if (id === 'sp-auto') { spVista = ''; spAutoAsignar(); }
  else if (id === 'sp-db') { spVista = 'db'; renderAll(); window.scrollTo(0, 0); navPush(); }
  else if (id === 'sp-historial') { spVista = 'historial'; renderAll(); window.scrollTo(0, 0); navPush(); }
  else if (id === 'sp-temas') { spVista = 'temas'; renderAll(); window.scrollTo(0, 0); navPush(); }
  else if (id === 'sp-pdf') spPDF();
  else if (id === 'sp-png') spPNG();
  else if (id === 'sp-compartir') spCompartir();
}
document.addEventListener('click', (e) => {
  if (uiTab !== 'sp' || uiLibro) return;
  const wk = e.target.closest('[data-sp-week]');
  if (wk) {
    const mon = parseDate(spKey());
    spSemanaKey = fmtDate(addDays(mon, 7 * Number(wk.dataset.spWeek)));
    if (spSemanaKey === spCurrentKey()) spSemanaKey = '';
    spPick = null; renderAll(); window.scrollTo(0, 0); navPush(); return;
  }
  if (e.target.closest('[data-sp-back]')) {
    navBackOr(() => { spVista = ''; spPick = null; renderAll(); window.scrollTo(0, 0); });
    return;
  }
  const nameBtn = e.target.closest('[data-sp-name]');
  if (nameBtn) {
    const [sec, idx, field] = nameBtn.dataset.spName.split(':');
    spPick = { sec, idx: Number(idx), field }; renderAll(); return;
  }
  const pickBtn = e.target.closest('[data-sp-pick]');
  if (pickBtn) {
    const [sec, idx, field] = pickBtn.dataset.spPick.split(':');
    spPick = { sec, idx: Number(idx), field }; renderAll(); return;
  }
  const pickVal = e.target.closest('[data-sp-pick-val]');
  if (pickVal && spPick) {
    const w = spWeekSaved(spKey());
    if (w[spPick.sec][spPick.idx]) w[spPick.sec][spPick.idx][spPick.field] = pickVal.dataset.spPickVal;
    spPick = null; save(); renderAll(); return;
  }
  if (e.target.closest('[data-sp-pick-close-btn]') || e.target.hasAttribute('data-sp-pick-close')) {
    spPick = null; renderAll(); return;
  }
  const addRow = e.target.closest('[data-sp-add-row]');
  if (addRow) {
    const sec = addRow.dataset.spAddRow;
    const w = spWeekSaved(spKey());
    w[sec].push(sec === 'finde'
      ? spRow('Sábado', '', '9:00 A.M.', '#1', 'Salón del Reino', 'X', 'X')
      : spRow('Martes', '', '9:00 A.M.', '#1', 'Salón del Reino', 'X', 'X'));
    save(); renderAll(); return;
  }
  const delRow = e.target.closest('[data-sp-del-row]');
  if (delRow) {
    const [sec, idx] = delRow.dataset.spDelRow.split(':');
    if (confirm('¿Borrar esta fila del programa?')) {
      const w = spWeekSaved(spKey());
      w[sec].splice(Number(idx), 1); save(); renderAll();
    }
    return;
  }
  const dbAdd = e.target.closest('[data-sp-db-add]');
  if (dbAdd) {
    const k = dbAdd.dataset.spDbAdd;
    const input = document.getElementById('spDbNew-' + k);
    const v = input ? input.value.trim() : '';
    if (!v) { alert('Escribe primero lo que vas a agregar.'); return; }
    const db = spData().db;
    if (!db[k].includes(v)) db[k].push(v);
    save(); renderAll(); return;
  }
  const dbDel = e.target.closest('[data-sp-db-del]');
  if (dbDel) {
    const i = dbDel.dataset.spDbDel.indexOf(':');
    const k = dbDel.dataset.spDbDel.slice(0, i);
    const idx = Number(dbDel.dataset.spDbDel.slice(i + 1));
    const db = spData().db;
    if (db[k][idx] && confirm('¿Borrar «' + db[k][idx] + '» de la base de datos?')) {
      db[k].splice(idx, 1); save(); renderAll();
    }
    return;
  }
  const histOpen = e.target.closest('[data-sp-hist-open]');
  if (histOpen) {
    spSemanaKey = histOpen.dataset.spHistOpen === spCurrentKey() ? '' : histOpen.dataset.spHistOpen;
    spVista = ''; spPick = null; renderAll(); window.scrollTo(0, 0); navPush(); return;
  }
  const histCopy = e.target.closest('[data-sp-hist-copy]');
  if (histCopy) {
    const origen = histCopy.dataset.spHistCopy;
    const destino = spKey();
    const sp = spData();
    const actual = sp.semanas[destino];
    const tieneNombres = actual && actual.entre.concat(actual.finde).some((r) => r.capitan && r.capitan !== 'X');
    if (tieneNombres && !confirm('Esta semana ya tiene capitanes. ¿Reemplazarla con la semana copiada?')) return;
    sp.semanas[destino] = spCloneWeek(sp.semanas[origen], false);
    spVista = ''; save(); renderAll(); window.scrollTo(0, 0); navPush(); return;
  }
  const tema = e.target.closest('[data-sp-tema]');
  if (tema) {
    spData().estilo = tema.dataset.spTema;
    spVista = ''; save(); renderAll(); window.scrollTo(0, 0); navPush(); return;
  }
});

if (typeof document !== 'undefined' && document.getElementById('view')) {
  repairCleanedSlots();
  applyTheme();
  navInit();
  renderAll();
  openMonth(uiMonthKey || guideMonthKey(new Date()));
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
