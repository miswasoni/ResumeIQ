import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/global.css'
import './styles/components.css'
import './styles/layout.css'
import './styles/auth.css'
import './styles/dashboard.css'
import './styles/resume.css'
import './styles/analysis.css'
import './styles/profile.css'
import './styles/not-found.css'
import './styles/responsive.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
