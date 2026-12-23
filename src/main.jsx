import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import { LanguageProvider } from './i18n.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* reducedMotion="user": gerakan dimatikan otomatis jika perangkat meminta */}
    <MotionConfig reducedMotion="user">
      <LanguageProvider><App /></LanguageProvider>
    </MotionConfig>
  </React.StrictMode>,
)
