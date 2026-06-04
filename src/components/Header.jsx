import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-content">
        <motion.div className="logo" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="logo-icon">✨</span>
          <h1>Enchanted</h1>
        </motion.div>
        
        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <a href="#categories">Themes</a>
          <a href="#preview">Preview</a>
          <a href="#features">Features</a>
          <button className="btn-primary">Download Now</button>
        </nav>
        
        <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header
