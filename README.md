# Programa Congregación — Vida y Ministerio

Aplicación web instalable (PWA) para crear y editar el programa semanal de la reunión Vida y Ministerio.

## Qué hace
- Crear, duplicar, editar y borrar programas y partes de la reunión (sección, título, minutos, categoría, asignado y ayudante).
- Agregar publicadores y categorías; asignar personas manualmente o en automático (evita repetir en el mismo programa y reparte según el uso en otros programas).
- Aviso en rojo cuando alguien queda repetido en el programa.
- Cuatro estilos: clásico, por bloques, moderno e ilustrado.
- Imprimir o guardar como PDF y descargar imagen PNG de alta resolución.
- Botón al programa oficial de la semana en wol.jw.org (su contenido no se copia en la app).
- Funciona en el teléfono y se puede instalar como PWA cuando se publique con HTTPS; sin conexión sigue abriendo (service worker).

## Datos
Por ahora los datos se guardan solo en el teléfono (`localStorage`, clave `programaCongregacion_v1`). No se cargaron nombres reales de publicadores.

## Pendiente para sincronizar
- Proyecto Supabase separado ya creado: `vida-y-ministerio-maynor` (dueño: caleromaynor7@gmail.com). No se tocó el proyecto `ayudas-para-las-reuniones`.
- Falta conectar la app a ese proyecto: se necesita la URL del proyecto y su clave pública (anon/publishable) válidas, crear las tablas (programas, partes, publicadores, categorías) con reglas de acceso para que solo el dueño y las personas autorizadas lean y escriban, y agregar el inicio de sesión. Sin esas claves válidas no se inventó ninguna conexión.
- Al sincronizar, conviene migrar los datos locales del teléfono a Supabase en el primer inicio de sesión.

## Publicación
Subir esta carpeta tal cual a un repositorio nuevo de GitHub y conectarlo a Vercel (sitio estático, sin compilación). Archivos: `index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`.

## Miembros precargados y copia de seguridad (2026-12-20)
- Vienen cargados los 121 miembros de los Grupos de Predicación de la Congregación Pueblo Nuevo (grupos 1 a 7), con su grupo visible y filtrable en Publicadores. Los nombres en rojo se conservaron tal como venían en la lista original, sin interpretarlos. Todos entran en la categoría general «Publicadores»; la categoría de cada uno se puede cambiar en la misma lista.
- A quien ya tenía datos en su teléfono se le agregan solo los que falten, sin duplicar (por nombre normalizado) y sin borrar programas, asignaciones ni publicadores propios. Si borra a alguien precargado, no vuelve a aparecer.
- Congregación inicial: Pueblo Nuevo (solo si el campo estaba vacío).
- Tarjeta «Copia de seguridad» en Publicadores: Guardar copia (.json) y Restaurar copia con confirmación.

## Mes de 4 semanas, plantillas y responsabilidades (2026-12-20)
- Pestaña «Mes · 4 semanas»: se elige el lunes de la primera semana de la Guía de actividades y la plantilla; crea/completa 4 semanas consecutivas (lunes a domingo) sin duplicar, en una página imprimible/PDF (horizontal) y PNG. Cada semana se puede editar; repetidos en rojo.
- Plantillas: Vida y Ministerio (presidente, apertura, Tesoros, Seamos mejores maestros, Vida cristiana con conductor y lector del Estudio, conclusión), Fin de semana (presidente, discurso público con tema/discursante/hospitalidad, conductor y lector de La Atalaya, anuncios) y Tareas técnicas (acomodadores, micrófonos, audio/video, plataforma, limpieza, recepción). «Nuevo con plantilla» crea un programa; «Aplicar plantilla» reemplaza las partes del actual con confirmación.
- Pestaña «Responsabilidades»: Coordinador, Secretario y Superintendente de servicio, cada uno con tareas editables asignables a los miembros, semana 1-4 o mensual, marca de hecho y vista imprimible de 4 semanas.
- Migración sin perder datos: programas, asignaciones, 121 miembros y copia de seguridad se conservan; las responsabilidades se siembran solo si no existían. Caché `programa-congregacion-v4`.

## Hoja imprimible entre semana / fin de semana (2026-12-20)
- Pantalla principal como hoja blanca imprimible: selector segmentado Entre Semana / Fin de Semana, barra de acciones (PDF, foto PNG, hojas de asignación, rotar tareas, automático) y casillas Semana 1 / Semana 2 para ver 1 o 2 semanas apiladas. La página de Mes · 4 semanas se conserva.
- Entre semana: mes y congregación, franja de semana y lectura, horas calculadas entre corchetes desde la hora de inicio según duraciones, franjas de color por sección (Tesoros gris azulado, Seamos mejores maestros ocre, Vida cristiana vino), lectura y demostraciones con columnas Sala Auxiliar y Sala Principal (participante y ayudante en cada sala).
- Debajo de cada programa: Tareas (audio, plataforma, Zoom/Telegram, acomodador, hospitalidad, vídeo, auditorio, llaves, micrófonos, puerta y personalizadas; persona o grupo) y Limpieza (ligera, mensual, a fondo, mayor). Fin de semana con su fecha de domingo, discurso público, Atalaya, hospitalidad, tareas y limpieza.
- Ajustar vista (mostrar/ocultar sala auxiliar, principal, descripciones y horas) y configurar horas (12/24 y hora de inicio). Editor plegable debajo de la hoja.
- Hojas de asignación individuales imprimibles, 4 por página (nombre, ayudante, fecha, asignación, sala, nota). Historial de asignaciones con buscador. Rotar tareas y limpieza entre semanas del mismo tipo.
- Responsabilidades agrupadas: Coordinador = programa/asignaciones/rotación/historial, Secretario = participantes/respaldo, Servicio = tareas/limpieza/grupos.
- Migración sin perder datos (programas viejos reciben tareas/limpieza por defecto y campos de sala); caché `programa-congregacion-v5`.

## Inicio ordenado y categorías (2026-12-20)
- Inicio es la página principal: generador de semana (lunes de la Guía) y dos tarjetas grandes, «Reunión entre semana» y «Reunión fin de semana»; al tocar cada una se abre su propia página. Pestañas: Inicio, Entre semana, Fin de semana, Publicadores, Mes · 4 semanas, Responsabilidades, Historial, Diseño de hoja.
- Miembros distinguidos: 9 ancianos (Mario Alarcón, David Zárate, Raúl Morales, Ricardo Martínez, Hilario Miranda, Isaías Vázquez, Mainor Calero, Hipolito Rosales, Israel López), 5 siervos ministeriales (José Ramirez, Salvador Morales, Josué López, Rodolfo Rosales, Jadiel López), 40 publicadores y 67 publicadoras. Meltem Viveros y Jamin Martínez quedan sin marcar hombre/mujer por no ser seguro; se puede marcar en Publicadores. Selectores agrupados por categoría.
- Reglas: los siervos ministeriales no pueden presidir la reunión de entre semana, ni Perlas escondidas, ni conducir el Estudio bíblico de la congregación (en el selector salen deshabilitados con «no puede esta parte», aviso en rojo si ya estaba asignado, y la automática los excluye). Hipólito solo puede Perlas escondidas o una asignación de 15 minutos de Nuestra vida cristiana. No se bloqueó presidir el fin de semana porque el usuario no lo mencionó.
- Migración sin perder datos (bandera `rolesV2`, respeta categorías manuales distintas); caché `programa-congregacion-v6`.

## Carga automática desde la Guía de actividades (2026-12-20)
- Función serverless `api/guia.js`: `GET /api/guia?fecha=AAAA-MM-DD` (cualquier día de la semana) consulta la página oficial de reuniones de wol.jw.org de esa semana ISO y devuelve solo estructura: rango de fechas, lectura semanal, canciones (apertura, intermedia y conclusión), títulos y minutos de Tesoros, Perlas, Lectura, Seamos mejores maestros, Vida cristiana y Estudio bíblico de la congregación, con referencias cortas (pasaje de la lectura, marco/lección de maestros, publicación del Estudio), y para el fin de semana el título de La Atalaya con su canción intermedia y de conclusión. No se copia texto largo de las publicaciones.
- En la app: al «Generar semana» en Inicio se cargan las dos reuniones; al abrir una semana sin cargar se trae sola; botón «Cargar desde la guía» en cada programa para reintentar/actualizar; «Crear / completar las 4 semanas» en Mes también carga las 4. Se conservan asignados (principal, ayudante y sala auxiliar), tareas, limpieza y partes propias; el emparejamiento es por tipo de parte y orden. Si no hay conexión o la semana aún no está publicada, avisa en claro y deja la edición manual.
- Sigue manual: asignar personas, tema y discursante del discurso público, canción de apertura del fin de semana, hospitalidad, tareas y limpieza.
- Verificado contra wol: 21-27 dic 2026 (Ezequiel 7, 8; canciones 128/139/154; Atalaya «Los buenos amigos…» 135/161) y 4-10 ene 2027 (Ezequiel 11, 12; 83/2/164; «Sigamos educando la conciencia…» 36/159). Nota: el 4 de enero de 2027 es la semana ISO 2027/1 en wol. Caché `programa-congregacion-v7`; `/api/` nunca se sirve desde la caché.
- Al publicar en GitHub hay que subir también la carpeta `api/` (archivo `api/guia.js`), además de `index.html`, `app.js`, `styles.css`, `sw.js` y `README.md`.

## Aspecto tipo página de referencia (2026-12-20)
- La página de cada reunión abre con selector segmentado Entre Semana / Fin de Semana (activo en verde azulado) y barra de botones de colores con iconos en el orden de la referencia: semana (morado), Configuración, Ajustar Vista, CONF. HORAS, Próximas Novedades, Registrar, Rotar Asignación, Historial, Descargar PDF, Tomar Foto con alcance vista actual/semana 1/semana 2/ambas, HOJA DE ASIGNACIÓN, CARGAR GUÍA (amarillo, carga automática oficial en vez de subir PDF), DISEÑO DE HOJA, Exportar Datos, Importar Datos y Salir (vuelve a Inicio). Sin símbolos de cruz.
- Debajo sigue la hoja blanca imprimible con título grande verde azulado, mes/congregación, franja de semana y lectura, horas entre corchetes, barras de color por sección (discurso público en verde azulado), Sala Auxiliar/Principal, Tareas y Limpieza; casillas Semana 1/Semana 2 para ver 1 o 2 semanas apiladas.
- Adaptado al teléfono como PWA: sin desplazamiento horizontal ni encimados; barra en 2 columnas (1 en pantallas muy angostas), pestañas en rejilla, hoja a ancho completo y nombres que se acomodan.
- Se conserva Inicio con generador y dos tarjetas, Mes 4 semanas, Responsabilidades, 121 miembros con categorías/reglas, guía automática, repetidos en rojo y copia de seguridad (Exportar/Importar usan esa misma copia). Caché `programa-congregacion-v8`.

## Editor ordenado, asignación automática y ventana de nombres (2026-12-21)
- Configuración abre solo ajustar vista y horas. El editor queda escondido en «✏️ Editar partes y asignaciones — toca para abrir», debajo de la hoja, y cada parte se ve a todo el ancho en el teléfono sin títulos ni nombres cortados (también Sala Auxiliar y Tareas).
- Botón «🤖 Asignar todo en automático» en Inicio (las dos reuniones de la semana) y en la página de cada reunión. Detecta ancianos (9), siervos ministeriales (5), publicadores (40), publicadoras (67) y joven/menor marcado, y reparte todas las partes: presidente, introducción, Tesoros, Perlas y conductor del Estudio solo ancianos; Vida cristiana 15 min ancianos o siervos; lectura y lectores solo hermanos; demostraciones de Seamos mejores maestros con ayudante del mismo sexo (mujer con mujer) y sala auxiliar con su ayudante; oración solo hermanos; hospitalidad, tareas y limpieza (grupo rotando por semana). Reglas intactas: siervos no presiden entre semana ni Perlas ni conducen el Estudio; Hipólito solo Perlas o Vida cristiana 15 min. Evita repetidos en la misma semana, rota usando el historial de programas guardados, conserva lo ya asignado (incluidos nombres libres) y deja en blanco con aviso lo que no pueda cubrir. Resumen visible: asignadas X de Y por reunión, repetidos, sin cubrir y dudas por verificar. El tema y el discursante del discurso público siguen manuales.
- Edad editable por persona (Sin marcar / Adulto / Joven / Menor) en Publicadores y al agregar; no se inventan edades. Filtro «Jóvenes»/«Menores» en Ver categoría. Menor solo demostraciones/ayudante; joven puede lectura, lector, oración, tareas y demostraciones.
- Tarjeta «⚠ Verificar» en Publicadores (y aviso en Inicio) con las dudas conocidas para confirmar con un toque: Meltem Viveros y Jamin Martínez (hombre/mujer), Mainor Calero = Maynor anciano, David Zárate = David anciano, Jadiel López = Jadhiel siervo, Salvador Morales = «SALVACIÓN» siervo. Si responde que no, la persona deja de contar como anciano/siervo y queda como publicador. Mientras no se confirme, la automática no usa a la persona dudosa en partes restringidas (presidente, Perlas, Tesoros, conductores, lectores, lectura, oración, Vida cristiana 15 min) y lo avisa en el resumen.
- Tocar un nombre (o «Sin asignar») en la hoja —también en Mes · 4 semanas, tareas y limpieza— abre una ventana desplegable a todo el ancho en el teléfono, sin nombres cortados, con solo los que pueden hacer esa parte (ancianos solo ancianos; demostraciones publicadores/publicadoras/jóvenes; ayudante del mismo sexo; limpieza también por grupo), buscador para escribir y filtrar, opción de escribir un nombre libre si no está en la lista y «Quitar asignación». Convive con la automática: automático reparte todo y tocar un nombre permite cambiarlo.
- Migración sin perder datos (edad, verificaciones, nombres libres y último resumen se guardan y viajan en la copia de seguridad); caché `programa-congregacion-v10-autoasignacion-nombres`. Al publicar: `index.html`, `app.js`, `styles.css`, `sw.js`, `README.md` (sin cambios en `api/guia.js`, manifiesto ni iconos).
