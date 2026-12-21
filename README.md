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
