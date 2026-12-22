# Alonsovip_store — Página web

Página de catálogo para **Alonsovip_store**, tienda de ropa urbana en Itacaruaré, Misiones.
Estilo blanco y negro tipo "set de filmación nocturno": letra Space Mono, títulos anchos, todo cuadrado y líneas de 1px.

## Estructura

```
alonsovip-store/
├── index.html          ← toda la página
├── 404.html            ← página de error
├── css/estilos.css     ← estilos (variables al principio)
├── js/main.js          ← colores, ventana de detalle, WhatsApp, animaciones
├── fonts/              ← tipografías incluidas (no depende de Google Fonts)
├── img/
│   ├── productos/      ← fotos del catálogo (.webp, fondo negro)
│   ├── editorial/      ← fotos de ambiente
│   ├── logo/           ← logo, favicon e íconos
│   └── og-alonsovip-store.jpg  ← imagen al compartir el link
├── favicon.ico
├── robots.txt          ← para Google
├── sitemap.xml         ← para Google
└── site.webmanifest
```

## Verla en la compu

Abrí la carpeta en VS Code y usá la extensión **Live Server** (clic derecho en `index.html` → *Open with Live Server*).
Bootstrap se carga desde internet (CDN), así que necesitás conexión.

## Antes de publicar: cambiar el dominio

Buscá `tudominio.com.ar` en todo el proyecto (Ctrl + Shift + F en VS Code) y reemplazalo por el dominio real.
Aparece en `index.html` (canonical, Open Graph y datos del local), `robots.txt` y `sitemap.xml`.

Si la publican con GitHub Pages, el dominio va a ser del estilo `https://USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Publicar en GitHub Pages

1. Subí la carpeta a un repositorio.
2. En el repo: **Settings → Pages → Branch: main / root → Save**.
3. A los minutos queda online. Después cambiá el dominio como se explica arriba.
4. Para que aparezca en Google: cargá el sitio en [Google Search Console](https://search.google.com/search-console) y enviá el `sitemap.xml`.
   También conviene crear o reclamar el perfil del local en **Google Business Profile** con la misma dirección y horarios.

## Datos que se pueden cambiar

| Qué | Dónde |
|---|---|
| Número de WhatsApp (`5493754400498`) | `js/main.js` (primera línea) y todos los links `wa.me` de `index.html` (Ctrl + H para reemplazar) |
| Horarios | `index.html` (sección Ubicación, pie y datos para Google) y `js/main.js` (punto 7, abierto/cerrado) |
| Colores y medidas | `css/estilos.css`, sección 1 (variables) |

## Agregar un producto nuevo

1. Guardá la foto en `img/productos/` en formato `.webp` (ideal 1000 × 1250 px, fondo negro).
2. En `index.html`, copiá un bloque `<article class="tarjeta-producto" ...>` de la misma categoría y cambiá:
   - `data-id`, `data-nombre`, `data-meta`
   - `data-variantes` (un objeto por color: `color`, `muestra`, `frente`, `espalda`)
   - el `src` y el `alt` de las imágenes, el nombre, la meta y el texto del link de WhatsApp.

## Qué tiene para SEO

- Título, descripción y palabras clave locales (Itacaruaré, Misiones).
- Datos estructurados `ClothingStore` (dirección, coordenadas, horarios, WhatsApp, Instagram) y `FAQPage`.
- Vista previa para WhatsApp, Instagram y Facebook (Open Graph).
- HTML semántico, textos alternativos en todas las fotos, idioma `es-AR`.
- Imágenes WebP livianas con carga diferida y fuentes locales precargadas.
- `robots.txt`, `sitemap.xml`, favicon y manifest.

## Accesibilidad

Botón "Saltar al contenido", navegación con teclado, foco visible, etiquetas `aria` y animaciones
que se desactivan si la persona tiene activado "reducir movimiento".

---

© 2026 Alonsovip_store. Todos los derechos reservados.
