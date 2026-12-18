# Gladiadores · sitio web

Sitio estático en [Astro](https://astro.build) para gladiadores.com.co. Netlify lo construye y publica solo con cada cambio en `main`.

## Dónde se edita cada cosa
Lo normal es editar desde el panel: entra a https://app.pagescms.org con la cuenta de GitHub y abre este repositorio. La configuración del panel está en `.pages.yml`.

- `src/content-data/*.json`: eventos, patrocinadores, galería, modalidades, quiénes somos, contacto, cifras y preguntas frecuentes (lo que edita el panel).
- `src/data/campeonato-2026.json`: tabla del campeonato (exportada de Supabase "Gladiadores Off-Road").
- `public/img/`: fotos y logos. `public/docs/`: reglamentos y PDFs.
- `public/_redirects`: redirecciones 301 desde las URLs del WordPress anterior.

## Antes de apuntar el dominio
- ✅ Quitado `X-Robots-Tag: noindex` (18 dic 2026).
- ✅ robots.txt en `Allow: /` con sitemap (`/sitemap.xml`, generado en src/pages/sitemap.xml.ts).

## Local
```
npm install
npm run dev
```

Publicación: Netlify (proyecto gladiadores-prueba) construye cada cambio en `main`.

## Seguridad
Este repositorio es público. Nunca guardes aquí claves, contraseñas ni tokens (por ejemplo de Supabase): van como variables de entorno en Netlify.
