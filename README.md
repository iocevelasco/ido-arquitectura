# IDO Arquitectura

Landing de IDO Arquitectura ("Ideas con denominación de origen"), estudio de arquitectura e interiorismo en Caracas.

**Web:** https://iocevelasco.github.io/ido-arquitectura/ (se publica sola con cada cambio en `main`).

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:7273/
npm run build
```

Stack: Vite + React + TypeScript + Tailwind. Ver `CLAUDE.md` para la organización del código y las reglas.

## Documentos

- `docs/guion-landing.md`: guion de contenido extraído del Canva, identidad visual y pendientes.
- `docs/estructura-visual.md`: dirección visual, wireframes por sección e interacciones.
- `docs/assets/`: recortes de referencia del equipo y logo.

## SEO

- `index.html`: title, description, canonical, Open Graph/Twitter, preload del logo del hero, JSON-LD
  (`ProfessionalService` + `WebSite`) y `<noscript>` con el contenido básico.
- **Prerender**: `npm run build` también corre `vite build --ssr src/entry-server.tsx` y
  `scripts/prerender.mjs`, que mete el HTML de `<App/>` en `dist/index.html` (y quita el `<noscript>`).
  Bots y asistentes de IA leen el contenido sin ejecutar JS; el cliente hidrata (`hydrateRoot` en `main.tsx`).
  Por eso los componentes no pueden leer `window`/`document` durante el render: sólo en `useEffect`.
- `seo/`: plantillas de `robots.txt`, `sitemap.xml` y `llms.txt`. El plugin `seoPlugin` de `vite.config.ts`
  reemplaza `%SITE_URL%` (y `%LASTMOD%` = fecha del build) y las publica en la raíz de `dist/`.
- URL canónica: `https://iocevelasco.github.io/ido-arquitectura` por defecto; con dominio propio,
  buildear con `VITE_SITE_URL=https://dominio.com VITE_BASE=/`.
- `public/og-image.jpg` (1200×630), `apple-touch-icon.png`, `icon-192.png`, `favicon-48.png`: compuestos
  desde el logo y una foto de Diasa.

**Datos duplicados**: equipo, servicios, tipologías, proyectos y contacto viven en `src/constants/data.ts`,
pero también están copiados a mano en el JSON-LD y el `<noscript>` de `index.html` y en `seo/llms.txt`
(y algunas fotos en `seo/sitemap.xml`). Si cambian en `data.ts`, actualizarlos ahí también.
