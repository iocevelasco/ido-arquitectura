import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// El build trae la home prerenderizada (scripts/prerender.mjs): se hidrata. En dev llega vacía.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
