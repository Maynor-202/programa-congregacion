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
