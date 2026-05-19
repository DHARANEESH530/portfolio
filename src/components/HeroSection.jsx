import { useState, useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const titles = ['Data Analyst', 'Power BI Developer', 'SQL Expert', 'Visualization Specialist']

export default function HeroSection() {
  const [displayText, setDisplayText] = useState('')
  const indexRef = useRef(0)
  const charRef = useRef(0)
  const deletingRef = useRef(false)
  const timerRef = useRef(null)

  const tick = useCallback(() => {
    const current = titles[indexRef.current]

    if (!deletingRef.current) {
      charRef.current++
      setDisplayText(current.slice(0, charRef.current))

      if (charRef.current >= current.length) {
        deletingRef.current = true
        timerRef.current = setTimeout(tick, 1500)
        return
      }
      timerRef.current = setTimeout(tick, 80)
    } else {
      charRef.current--
      setDisplayText(current.slice(0, charRef.current))

      if (charRef.current <= 0) {
        deletingRef.current = false
        indexRef.current = (indexRef.current + 1) % titles.length
        timerRef.current = setTimeout(tick, 300)
        return
      }
      timerRef.current = setTimeout(tick, 40)
    }
  }, [])

  useEffect(() => {
    timerRef.current = setTimeout(tick, 500)
    return () => clearTimeout(timerRef.current)
  }, [tick])

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
  }

  return (
    <section className="hero" id="hero">
      <div className="hero-orbs">
        <motion.div
          className="hero-orb hero-orb-1"
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-orb hero-orb-2"
          animate={{ x: [0, -50, 30, 0], y: [0, 40, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-orb hero-orb-3"
          animate={{ scale: [1, 1.3, 0.8, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero-greeting" variants={item}>Welcome to my world</motion.p>
        <motion.h1 className="hero-name" variants={item}>Dharaneesh P</motion.h1>
        <motion.p className="hero-title" variants={item}>
          I am a <span className="typed-text">{displayText}</span>
        </motion.p>
        <motion.p className="hero-desc" variants={item}>
          Passionate about uncovering insights from data to support business performance
          and decision-making. Skilled in Excel, Power BI, SQL, and Tableau.
        </motion.p>
        <motion.div className="hero-cta" variants={item}>
          <motion.a
            href="#projects"
            className="gradient-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>View Projects</span>
          </motion.a>
          <motion.a
            href="#contact"
            className="outline-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Get in Touch</span>
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="mouse" />
        <span>Scroll down</span>
      </motion.div>
    </section>
  )
}
