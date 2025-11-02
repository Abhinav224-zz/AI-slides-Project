// ============================================
// MAIN ENTRY POINT OF THE APPLICATION
// ============================================
// This is the first file that runs when the app starts
// It connects React to the HTML page

import { StrictMode } from 'react'           // React's strict mode for highlighting potential problems
import { createRoot } from 'react-dom/client' // React 18+ method to render app
import './index.css'                          // Global CSS styles
import App from './App.jsx'                   // Main App component

// ============================================
// RENDER THE APP
// ============================================
// Find the HTML element with id="root" (in index.html)
// Then render our React app inside it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* StrictMode helps catch bugs by running extra checks in development */}
    <App />
  </StrictMode>,
)
