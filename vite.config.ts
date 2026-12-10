import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// URL canónica de producción, sin barra final. Con dominio propio: VITE_SITE_URL=https://dominio.com
const DEFAULT_SITE_URL = 'https://iocevelasco.github.io/ido-arquitectura'

/**
 * SEO: reemplaza %SITE_URL% en index.html y publica en la raíz del build los archivos de seo/
 * (robots.txt, sitemap.xml, llms.txt), con %SITE_URL% y %LASTMOD% (fecha del build) resueltos.
 */
function seoPlugin(siteUrl: string): Plugin {
  const dir = resolve(__dirname, 'seo')
  const lastmod = new Date().toISOString().slice(0, 10)
  const fill = (text: string) =>
    text.split('%SITE_URL%').join(siteUrl).split('%LASTMOD%').join(lastmod)
  const files = () => readdirSync(dir).filter((f) => !f.startsWith('.'))
  let ssr = false
  return {
    name: 'ido-seo',
    configResolved(config) {
      ssr = Boolean(config.build.ssr)
    },
    transformIndexHtml: { order: 'pre', handler: fill },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = req.url?.split('?')[0].replace(/^\//, '')
        if (!name || !files().includes(name)) return next()
        res.setHeader('Content-Type', name.endsWith('.xml') ? 'application/xml' : 'text/plain; charset=utf-8')
        res.end(fill(readFileSync(resolve(dir, name), 'utf8')))
      })
    },
    generateBundle() {
      if (ssr) return // el bundle SSR del prerender no publica archivos
      for (const name of files()) {
        this.emitFile({ type: 'asset', fileName: name, source: fill(readFileSync(resolve(dir, name), 'utf8')) })
      }
    },
  }
}

// Base por defecto: GitHub Pages (/ido-arquitectura/). Con dominio propio se buildea con VITE_BASE=/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '')
  return {
    plugins: [react(), seoPlugin(siteUrl)],
    base: env.VITE_BASE || '/ido-arquitectura/',
    server: { port: 7273, strictPort: true },
    preview: { port: 7273, strictPort: true },
  }
})
