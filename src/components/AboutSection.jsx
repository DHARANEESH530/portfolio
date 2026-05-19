import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / 40)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 30)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
}

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="container">
        <motion.h2
          className="section-title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </motion.h2>

        <div className="about-grid">
          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="about-image-ring" />
            <img
              src="/dharaneesh.png"
              alt="Dharaneesh P"
              className="about-image-photo"
            />
          </motion.div>

          <div className="about-text">
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Data Analyst with a Passion for Insights
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Data Analyst fresher with knowledge of Excel, Power BI, SQL and Tableau.
              Skilled in data cleaning, visualization, and KPI analysis through academic
              and project work. Passionate about uncovering insights from data to support
              business performance and decision-making.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              Based in Tamil Nadu, India. Currently pursuing MCA at AVS College of Arts
              and Science, Salem. Also a state-level hockey player who represented
              Tamil Nadu in SGFI Nationals.
            </motion.p>

            <motion.div
              className="about-stats"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <div className="stat-item">
                <div className="stat-number"><Counter target={5} suffix="+" /></div>
                <div className="stat-label">Tools</div>
              </div>
              <div className="stat-item">
                <div className="stat-number"><Counter target={50} suffix="K+" /></div>
                <div className="stat-label">Records Analyzed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number"><Counter target={2} suffix="x" /></div>
                <div className="stat-label">Nationals</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
