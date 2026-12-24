import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/inter-tight'
import '@fontsource/instrument-serif'
import '@fontsource-variable/jetbrains-mono'
import './styles/global.css'
import './styles/chrome.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/projects.css'
import './styles/reports.css'
import './styles/experience.css'
import './styles/skills.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
