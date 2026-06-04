import React from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <motion.h2 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Transform Your Typing Experience
        </motion.h2>
        
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          448+ Premium Aesthetic Keyboard Themes. Neon. Glitter. Marble. Halloween. 4K. 3D. And More.
        </motion.p>
        
        <motion.div 
          className="hero-stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="stat">
            <h3>448+</h3>
            <p>Themes</p>
          </div>
          <div className="stat">
            <h3>16</h3>
            <p>Categories</p>
          </div>
          <div className="stat">
            <h3>100%</h3>
            <p>Ad-Optimized</p>
          </div>
          <div className="stat">
            <h3>4K</h3>
            <p>Ultra HD</p>
          </div>
        </motion.div>
        
        <motion.div 
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <button className="btn-primary btn-large">🚀 Download Free</button>
          <button className="btn-secondary btn-large">📺 Watch Demo</button>
        </motion.div>
      </div>
      
      <div className="hero-decoration">
        <div className="decoration-item" style={{ '--delay': '0s' }}></div>
        <div className="decoration-item" style={{ '--delay': '1s' }}></div>
        <div className="decoration-item" style={{ '--delay': '2s' }}></div>
      </div>
    </section>
  )
}

export default Hero
