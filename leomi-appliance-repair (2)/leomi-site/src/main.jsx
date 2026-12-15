import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/manrope'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import App from './App'
import './styles/global.css'
import './styles/components.css'
import './styles/pages.css'
import './styles/home.css'
import './styles/extra.css'
import './styles/booking.css'
import './styles/hero-photo.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
