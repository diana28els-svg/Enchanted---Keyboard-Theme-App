import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useThemeStore } from '../store/themeStore'
import ThemeCard from './ThemeCard'
import './CategoriesGrid.css'

function CategoriesGrid() {
  const { categories } = useThemeStore()
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [expandedCategory, setExpandedCategory] = useState(null)

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <section id="categories" className="categories-section">
      <h2 className="section-title">🎨 16 Premium Categories</h2>
      <p className="section-subtitle">448+ Unique HD Themes</p>
      
      <motion.div 
        className="categories-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {categories.map((category, idx) => (
          <motion.div key={idx} variants={item}>
            <ThemeCard 
              category={category}
              isExpanded={expandedCategory === idx}
              onExpand={() => setExpandedCategory(expandedCategory === idx ? null : idx)}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default CategoriesGrid
