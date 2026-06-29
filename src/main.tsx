import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles.css'
import App from './app'

// Entry point for client
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
