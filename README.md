# Web personal de Ángel Núñez García

Portfolio personal (español / inglés) con CV descargable.

## Cómo actualizarla

- **Todo el contenido** (textos, experiencia, formación, proyectos, contacto) está en `contenido.js`, en español (`es`) y en inglés (`en`).
- **Los CV en PDF** se generan a partir de ese mismo archivo: `node herramientas/generar-cv.js` (necesita Playwright).
- **La foto** está en `img/angel.jpg`.
- **Los colores y el diseño** están en `styles.css` (variables al principio del archivo).

Cada cambio que se sube a la rama `main` se publica automáticamente con GitHub Pages.

## Al publicar un cambio

Actualiza el número `?v=...` de `styles.css`, `contenido.js` y `app.js` en `index.html` (por ejemplo, con la fecha y la hora). Así los móviles descargan la versión nueva en lugar de la que tenían guardada.

## Banner de la portada

El gráfico del banner se dibuja con código en `js/banner.js` (no es una imagen). Para cambiar su forma, cambia el número de `seed` o la `tendencia`.
