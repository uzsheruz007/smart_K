import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3500,
        style: {
          borderRadius: '16px',
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 600,
          fontSize: '14px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
        },
        success: {
          iconTheme: { primary: '#9BBB59', secondary: '#fff' },
          style: { background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' },
        },
        error: {
          iconTheme: { primary: '#C0504D', secondary: '#fff' },
          style: { background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca' },
        },
        loading: {
          style: { background: '#eff6ff', color: '#1e40af', border: '1px solid #bfdbfe' },
        },
      }}
    />
  </React.StrictMode>
)
