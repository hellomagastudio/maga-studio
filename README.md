# Maga Studio — sitio web

Rediseño de [magastudio.xyz](https://magastudio.xyz): estudio boutique de branding y dirección de arte.
Sitio estático, sin dependencias ni frameworks: HTML semántico, CSS y JavaScript vanilla.

## Comandos

```bash
npm run build   # genera el sitio en dist/
npm run serve   # previsualiza dist/ en http://localhost:4321
npm run dev     # build + serve
```

Requiere Node 18 o superior. No hay que instalar paquetes.

## Estructura

```
build.mjs                 Generador estático (src → dist)
src/
  data/
    site.mjs              Contacto, redes, navegación, endpoint del formulario
    projects.mjs          Proyectos, casos de estudio, social media y reels
    services.mjs          Servicios y proceso de trabajo
    alts.mjs              Textos alternativos de las imágenes
    images.json           Manifiesto de imágenes (generado)
  templates/              Layout (SEO, OG, JSON-LD) y componentes reutilizables
  pages/                  Una función por página
  assets/
    css/main.css          Sistema visual completo (tokens, retícula, componentes)
    js/main.js            Interacciones (menú, apariciones, filtros, reels, formulario)
    fonts/                Instrument Serif + Instrument Sans (SIL OFL)
    img/                  WebP optimizados en varios anchos (srcset)
    video/                Reels comprimidos (H.264, faststart)
    brand/og.jpg          Imagen para compartir en redes
  static/                 favicon, manifest, _headers (se copian a la raíz)
scripts/
  process-assets.mjs      Convierte los originales en WebP/MP4 optimizados
  asset-map.json          Nombre semántico → archivo original
  reels.json              Reels y sus portadas
  brand-assets.mjs        Genera favicons e imagen OG (Playwright)
  serve.mjs               Servidor local
```

## Editar contenido

- **Agregar un proyecto:** añade sus imágenes en `scripts/asset-map.json`, ejecuta
  `node scripts/process-assets.mjs <carpeta-originales>` y crea la entrada en
  `src/data/projects.mjs` (la página del caso se genera sola).
- **Textos de casos de estudio:** `context`, `concept` y `solution` en `projects.mjs`.
- **Contacto y redes:** `src/data/site.mjs`.

## Formulario de contacto

Usa [FormSubmit](https://formsubmit.co) (sin backend). **El primer envío dispara un
correo de activación a hellomagastudio@gmail.com: hay que confirmarlo una vez.**
Si el envío falla, el formulario ofrece un enlace `mailto:` con el mensaje ya redactado.
Para usar otro servicio (Formspree, Netlify Forms…), cambia `formEndpoint` en `site.mjs`.

## Publicar

Sube la carpeta `dist/` a cualquier hosting estático. Recomendado: **Cloudflare Pages**
o **Netlify** (ambos leen `_headers` y sirven `404.html` automáticamente).
Comando de build: `npm run build` · Carpeta de salida: `dist`.
