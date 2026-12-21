import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import AppRoutes from './App'
import { LangProvider } from './lib/i18n'

// Les pages sont générées en HTML à la compilation (référencement) ; le navigateur reprend ensuite la main.
const root = document.getElementById('root')!
root.innerHTML = ''
createRoot(root).render(
  <StrictMode>
    <LangProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </LangProvider>
  </StrictMode>,
)
