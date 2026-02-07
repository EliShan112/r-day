import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import Rose from './components/Rose'
import FloatingPetals from './components/FloatingPetals'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="app-container">
      <FloatingPetals />

      <div className="content-wrapper">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-section"
        >
          <h1 className="title">
            Happy Rose Day
          </h1>
          <p className="subtitle">
            "A single rose can be my garden... a single friend, my world."
          </p>
        </motion.div>

        <div onClick={() => setIsOpen(!isOpen)} className="rose-wrapper">
          <motion.div
            animate={{ rotate: isOpen ? [0, 5, -5, 0] : 0 }}
            transition={{ duration: 0.5 }}
            className="rose-motion"
          >
            <Rose />
          </motion.div>

          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="instruction-text"
          >
            {isOpen ? "Tap to close" : "Tap the rose"}
          </motion.p>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="message-card glass-card"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="icon-container"
              >
                <Heart className="heart-icon" size={64} fill="currentColor" />
              </motion.div>

              <h2 className="card-title">To You</h2>
              <p className="card-body">
                May your life be as beautiful and fragrant as a blooming rose.
                Wishing you love, happiness, and clearer days ahead!
              </p>
              <div className="card-footer">
                Happy Rose Day! 🌹
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="footer">
        Created with ❤️
      </div>
    </div>
  )
}

export default App
