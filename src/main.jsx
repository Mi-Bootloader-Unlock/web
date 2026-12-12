import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/onest'
import '@fontsource-variable/sora'
import '@fontsource-variable/familjen-grotesk'
import 'misans/lib/Latin/MiSansLatin-Regular.min.css'
import 'misans/lib/Latin/MiSansLatin-Medium.min.css'
import 'misans/lib/Latin/MiSansLatin-Semibold.min.css'
import 'misans/lib/Latin/MiSansLatin-Bold.min.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
