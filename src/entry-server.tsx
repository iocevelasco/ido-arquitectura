import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** HTML de la home para el prerender del build (scripts/prerender.mjs). */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
