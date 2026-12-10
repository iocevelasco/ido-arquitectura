// Prerender de la home: inserta el HTML de <App/> en dist/index.html para que buscadores y
// asistentes de IA lean el contenido sin ejecutar JavaScript. Corre después de `vite build --ssr`.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const appHtml = render()
if (!appHtml.includes('<h1')) throw new Error('prerender: el HTML renderizado no trae <h1>')

/** Reemplaza un patrón o rompe el build: mejor fallar que publicar una página vacía. */
function replaceOrThrow(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender: no se encontró ${label} en dist/index.html`)
  return html.replace(pattern, replacement)
}

let html = readFileSync(htmlPath, 'utf8')
html = replaceOrThrow(html, /<div id="root"><\/div>/, () => `<div id="root">${appHtml}</div>`, '<div id="root">')
// Con el contenido ya en el HTML, el respaldo <noscript> sobra (y duplicaría el <h1>).
html = replaceOrThrow(html, /\s*<!--[^>]*?JavaScript[\s\S]*?-->\s*<noscript>[\s\S]*?<\/noscript>/, '', '<noscript>')
writeFileSync(htmlPath, html)
rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: dist/index.html (${(appHtml.length / 1024).toFixed(1)} kB de HTML)`)
