import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import CategoriesGrid from './components/CategoriesGrid'
import KeyboardPreview from './components/KeyboardPreview'
import AdBanner from './components/AdBanner'
import Footer from './components/Footer'
import { useThemeStore } from './store/themeStore'
import './App.css'

function App() {
  const [scrollY, setScrollY] = useState(0)
  const { initializeThemes } = useThemeStore()

  useEffect(() => {
    initializeThemes()
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app" style={{ '--scroll': scrollY + 'px' }}>
      {/* Top Banner Ad */}
      <AdBanner position="top" type="banner" />
      
      <Header />
      <Hero />
      
      {/* Rectangle Ad - Right Sidebar */}
      <div className="ad-sidebar-container">
        <div className="ad-sidebar">
          <AdBanner position="sidebar" type="rectangle" />
        </div>
        
        <main className="main-content">
          <CategoriesGrid />
          
          {/* Interstitial Ad Space */}
          <AdBanner position="middle" type="interstitial" />
          
          <KeyboardPreview />
        </main>
      </div>
      
      {/* Sticky Bottom Ad */}
      <AdBanner position="bottom" type="rectangle" />
      
      <Footer />
    </div>
  )
}

export default App
