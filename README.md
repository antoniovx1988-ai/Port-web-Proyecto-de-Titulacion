# Portafolio de Titulación · Eva Quezada & Antonio Viñachi
Taller de Titulación — Arte y Nuevos Medios · FAUCE – UCE

Sitio estático (HTML/CSS/JS), sin dependencias salvo Google Fonts.

## Estructura
| Archivo | Para qué sirve |
|---|---|
| `content.js` | **Todo el contenido**: textos, fichas, imágenes, video. Edita aquí. |
| `fx.js` | Fondos animados (rings, hyphae, cups, tentacles, hex, network, blueprint, flow). |
| `app.js` | Navegación y vistas. |
| `styles.css` | Estilos y paleta (variables al inicio). |
| `assets/` | Tus imágenes `.webp`. |

## Imágenes (`assets/`)
obra1-flavus, obra2-cartografia, obra3-xylanhtar, obra4-bacteriofago,
boceto-2d, maqueta-plastilina, render-3d-general (todas `.webp`).
Sin archivo se muestra un placeholder SVG con su nombre.
Si no tienes .webp, también funcionan .jpg, .jpeg o .png con el mismo nombre (ej. `boceto-2d.jpg`).
Los nombres deben coincidir exactamente, en minúsculas y sin espacios.

## Proceso (menú 05)
El botón abre el enlace de `proceso.url` en `content.js` (Are.na).

## Videos
Hay dos lugares: **Bacteriófago T4** (pestaña "Video") y **Render 3D general** (botón "▶ Video" en Espacialidad y Maqueta).
Abre `content.js`, busca `video: ""` y pega el enlace entre las comillas:
- YouTube: `https://www.youtube.com/watch?v=XXXXXXXXXXX` (o youtu.be). Súbelo como "No listado".
- Vimeo: `https://vimeo.com/123456789`
- Google Drive: `https://drive.google.com/file/d/ID/view` (compartido como "Cualquier persona con el enlace").
- Archivo propio: copia el .mp4 a `assets/` y escribe `assets/mi-video.mp4` (máx. 25 MB por la web de GitHub).
Los videos de YouTube/Vimeo/Drive no se ven abriendo `index.html` desde la carpeta; funcionan en el sitio publicado.

## Despliegue en Netlify
Conecta el repositorio; publish directory: `.` (ya definido en `netlify.toml`).
