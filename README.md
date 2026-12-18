# Gladiadores · sitio web

Sitio estático en [Astro](https://astro.build) para gladiadores.com.co. Netlify lo construye y publica solo con cada cambio en `main`.

## Dónde se edita cada cosa
- `src/data/site.ts`: contacto, redes, cifras, modalidades, eventos del calendario, patrocinadores, preguntas frecuentes y galería.
- `src/data/campeonato-2026.json`: tabla del campeonato (exportada de Supabase "Gladiadores Off-Road").
- `public/img/`: fotos y logos. `public/docs/`: reglamentos y PDFs.
- `public/_redirects`: redirecciones 301 desde las URLs del WordPress anterior.

## Antes de apuntar el dominio
- Quitar `X-Robots-Tag: noindex` de `public/_headers`.
- Cambiar `public/robots.txt` a `Allow: /` y agregar el sitemap.

## Local
```
npm install
npm run dev
```
