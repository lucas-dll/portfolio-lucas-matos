import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource-variable/inter/wght.css'
import './styles/global.css'
import './styles/hero.css'
import './styles/sections.css'
import App from './App'

const root = document.getElementById('root')
const buildYear = root.dataset.buildYear
const app = (
  <StrictMode>
    <App initialYear={buildYear ? Number(buildYear) : undefined} />
  </StrictMode>
)

if (buildYear) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
