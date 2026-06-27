import React from 'react'
import '../styles/globals.css'
import 'leaflet/dist/leaflet.css'
import { ThemeProvider } from '../context/ThemeContext'
import Navbar from '../components/Navbar'
import WhatsAppButton from '../components/WhatsAppButton'

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Navbar />
      <Component {...pageProps} />
      <WhatsAppButton />
    </ThemeProvider>
  )
}

