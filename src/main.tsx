import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './app'
import './shared/design/tokens/global.css'

// Keep the reel tracking tags so the contact form can send them after the visitor moves between pages.
const tags = new URLSearchParams(location.search)
if (tags.get('utm_content')) {
  try { sessionStorage.setItem('reel-tags', JSON.stringify(Object.fromEntries([...tags].filter(([key]) => key.startsWith('utm_'))))) } catch { /* storage blocked */ }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
