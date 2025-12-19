import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App' // <--- Vérifiez que cette ligne existe !
import './index.css'    // (Optionnel)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)