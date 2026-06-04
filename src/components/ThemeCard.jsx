import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './ThemeCard.css'

function ThemeCard({ category, isExpanded, onExpand }) {
  const cardVariants = {
    hover: {
      y: -10,
      boxShadow: '0 20px 40px rgba(102, 126, 234, 0.3)'
    }
  }

  const contentVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto' }
  }

  return (
    <motion.div 
      className={`theme-card ${category.class}`}
      whileHover="hover"
      variants={cardVariants}
      onClick={onExpand}
    >
      <div className="card-header">
        <span className="card-icon">{category.icon}</span>
        <div className="card-title">
          <h3>{category.name}</h3>
          <p className="theme-count">28 Themes</p>
        </div>
        <span className={`expand-icon ${isExpanded ? 'active' : ''}`}>⋮</span>
      </div>
      
      <p className="card-description">{category.description}</p>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            className="card-expanded"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="themes-mini-grid">
              {category.themes.slice(0, 9).map((theme, idx) => (
                <div key={idx} className="theme-mini-tile" title={theme.name}>
                  {theme.name.split(' ')[0]}
                </div>
              ))}
            </div>
            <button className="btn-primary btn-expand">View All 28 Themes</button>
          </motion.div>
        )}
      </AnimatePresence>
      
      {category.isPremium && <div className="pro-badge">PRO</div>}
    </motion.div>
  )
}

export default ThemeCard
