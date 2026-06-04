import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './KeyboardPreview.css'

function KeyboardPreview() {
  const [activeKey, setActiveKey] = useState(null)

  const keys = [
    { row: 1, keys: ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'] },
    { row: 2, keys: ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', '⌫'] },
    { row: 3, keys: ['⇧', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '.', '↵'] }
  ]

  return (
    <section id="preview" className="keyboard-preview-section">
      <h2 className="section-title">⌨️ Live Keyboard Preview</h2>
      
      <div className="keyboard-container">
        <div className="keyboard">
          {keys.map((row, rowIdx) => (
            <div key={rowIdx} className="keyboard-row">
              {row.keys.map((key, keyIdx) => (
                <motion.button
                  key={keyIdx}
                  className="keyboard-key"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setActiveKey(`${rowIdx}-${keyIdx}`)}
                  onMouseLeave={() => setActiveKey(null)}
                  onClick={() => console.log(`Clicked: ${key}`)}
                >
                  {key}
                </motion.button>
              ))}
            </div>
          ))}
          
          <div className="spacebar-container">
            <motion.button
              className="spacebar"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              SPACE
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default KeyboardPreview
