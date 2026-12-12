import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/onest'
import '@fontsource-variable/sora'
import '@fontsource-variable/familjen-grotesk'
import '@fontsource-variable/roboto-condensed'
import '@fontsource-variable/exo-2'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
