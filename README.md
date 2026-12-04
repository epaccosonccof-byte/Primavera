# PRIMAVERA — tienda web estática

Sitio web de moda minimalista implementado con **HTML5, CSS3 y JavaScript puro**. Utiliza Supabase como catálogo y almacenamiento de suscripciones, y puede publicarse en GitHub Pages o Vercel.

## 1. Contenido

- `index.html`: página principal semántica y optimizada para SEO.
- `src/css/styles.css`: diseño responsive para escritorio, tablet y móvil.
- `script.js`: menú, búsqueda, carrito, consulta HTTP con `fetch()`, procesamiento JSON y suscripciones.
- `src/js/supabase-config.js`: URL y clave pública (publishable) del proyecto Supabase.
- `supabase-schema.sql`: tablas, índices, datos iniciales y políticas RLS.
- `assets/images/`: fotografías optimizadas en WebP.
- `assets/icons/`: iconos de la interfaz.
- `design/`: capturas de referencia de escritorio, tablet y móvil.

## 2. Configurar Supabase (necesario para la base de datos)

1. Ingresa al panel de Supabase del proyecto indicado.
2. Abre **SQL Editor**.
3. Selecciona **New query**.
4. Copia todo el contenido de `supabase-schema.sql`.
5. Ejecuta la consulta (**Run**).
6. En **Table Editor**, verifica las tablas `products`, `newsletter_subscribers` y `contact_messages`.
7. Abre la web y revisa la consola del navegador. Debe aparecer el mensaje de inicialización de Supabase y los productos deben cargarse desde la tabla.

La configuración pública del cliente se encuentra en `src/js/supabase-config.js`. La clave `sb_publishable_...` está diseñada para utilizarse en el navegador. **No agregues nunca una clave `service_role` o `secret` al frontend.**

### Seguridad y alcance

- RLS está activado en las tres tablas.
- Los visitantes solo pueden consultar productos activos.
- Los visitantes pueden insertar suscripciones y mensajes, pero no leer la lista de correos o mensajes.
- El catálogo se administra desde el panel SQL de Supabase; el frontend no ofrece edición de productos.
- El carrito se guarda localmente en el navegador (`localStorage`).
- No hay pasarela de pago ni procesamiento real de pedidos. El botón «Continuar» lo indica expresamente.
- Para producción comercial, añade CAPTCHA/antispam, validación adicional y un backend/Edge Function para procesos sensibles.

## 3. Ejecutar localmente

Como el proyecto usa módulos JavaScript y llamadas externas, es recomendable abrirlo mediante un servidor local:

### Opción A: Visual Studio Code
1. Abre la carpeta del proyecto.
2. Instala la extensión **Live Server**.
3. Haz clic derecho en `index.html`.
4. Selecciona **Open with Live Server**.

### Opción B: Python
Desde la carpeta del proyecto ejecuta:

```bash
python -m http.server 5500
```

Abre `http://localhost:5500`.

No abras el HTML directamente con `file://`, porque el navegador puede bloquear módulos y solicitudes de red.

## 4. Publicar en GitHub

1. Crea un repositorio nuevo llamado `primavera`.
2. Sube el contenido de esta carpeta a la raíz del repositorio (el `index.html` debe quedar en la raíz).
3. Puedes hacerlo desde GitHub web o con Git:

```bash
git init
git add .
git commit -m "Primera versión de Primavera"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/primavera.git
git push -u origin main
```

Reemplaza `TU-USUARIO` por tu usuario real de GitHub.

## 5. Desplegar en Vercel

1. Ingresa a https://vercel.com/ e inicia sesión con GitHub.
2. Selecciona **Add New → Project**.
3. Importa el repositorio `primavera`.
4. Framework Preset: **Other**.
5. Build Command: dejar vacío.
6. Output Directory: `.` (raíz).
7. Pulsa **Deploy**.

Cada `git push` a la rama conectada generará un nuevo despliegue. No se necesita Node, React, Vite ni un proceso de compilación.

## 6. Requisitos académicos incluidos

- Variables `let` y `const`, tipos string/number/boolean, operadores aritméticos y de comparación.
- Funciones y `console.log()`.
- iFrame externo funcional (mapa de Perú).
- Botón «Consultar información».
- `fetch()` HTTP, lectura JSON, presentación de tres productos/datos y manejo de errores.
- Imágenes WebP, `loading="lazy"`, `fetchpriority` y `preload` para la imagen principal.
- `srcset` puede añadirse cuando existan versiones exportadas a diferentes resoluciones; no se inventan variantes.
- HTML semántico, metadatos SEO, Open Graph, datos estructurados y textos ALT.
- Diseño adaptable y accesibilidad básica (labels, foco, skip link, estados aria).

## 7. Evaluación técnica

Antes de entregar:
1. Abre la web desplegada en Chrome.
2. Pulsa `F12` → **Console** y comprueba que no existan errores.
3. Comprueba catálogo, búsqueda, carrito y formulario de suscripción.
4. Prueba el botón de consulta externa y el iFrame.
5. Ejecuta Lighthouse en Chrome DevTools (Performance, Accessibility, Best Practices y SEO).
6. Revisa el diseño en anchos de escritorio, tablet y móvil.

## 8. Limitaciones conocidas

- La API externa de demostración usa `dummyjson.com`; necesita conexión a Internet y puede cambiar sus datos.
- El mapa se carga desde Google Maps.
- El sitio no procesa pagos ni registra órdenes reales.
- Los datos de marca, materiales, producción y envío son textos de presentación del prototipo y deben verificarse antes de utilizarlos como afirmaciones comerciales.
