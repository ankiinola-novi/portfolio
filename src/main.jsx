import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/space-grotesk'
import '@fontsource/instrument-serif'
import '@fontsource-variable/jetbrains-mono'
import './styles/global.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/projects.css'
import './styles/mockups.css'
import './styles/skills.css'
import './styles/linux.css'
import './styles/journey.css'
import './styles/education.css'
import './styles/philosophy.css'
import './styles/contact.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
