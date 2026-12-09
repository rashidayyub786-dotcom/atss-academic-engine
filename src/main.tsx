import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { seedDefaults } from './lib/defaults'

seedDefaults().catch(console.error).finally(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
))

// Ask the browser to keep saved lessons permanently (not auto-cleared when disk is low).
navigator.storage?.persist?.().catch(() => {})
