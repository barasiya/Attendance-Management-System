import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import axios from "axios"

// 🔥 IMPORTANT LINE (MISSING THA)
axios.defaults.withCredentials = true

export const serverUrl = "http://localhost:8000"

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
  </AuthProvider>
)
