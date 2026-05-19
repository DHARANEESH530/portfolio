import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const projectFeatures = [
  'Analyzed 50,000+ records to identify trends in delays, cancellations, and fraud risk',
  'Designed and developed interactive dashboards using Power BI, Excel, and Tableau with KPIs',
  'Created DAX measures and performed data cleaning & transformation for accurate analysis',
  'Implemented What-if analysis and used Key Influencers visual to identify drivers of revenue',
  'Developed drill-through reports for region → customer-level insights and enhanced Data visualization',
]

const tags = ['Power BI', 'Excel', 'Tableau', 'DAX', 'SQL', 'Data Cleaning']

export default function ProjectsSection() {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -10, y: x * 10 })
    cardRef.current.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    cardRef.current.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Projects
        </motion.h2>

        <motion.div
          className="project-card-wrapper"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="project-card"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <div className="project-header">
              <div className="project-icon">📊</div>
              <h3 className="project-title">Order Performance & Risk Analysis Dashboard</h3>
            </div>

            <p className="project-desc">
              A comprehensive data analytics project analyzing order performance metrics,
              identifying risk patterns, and providing actionable business insights through
              interactive dashboards.
            </p>

            <ul className="project-features">
              {projectFeatures.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  {f}
                </motion.li>
              ))}
            </ul>

            <div className="project-tags">
              {tags.map((tag, i) => (
                <motion.span
                  key={tag}
                  className="project-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
                  whileHover={{ scale: 1.1, borderColor: 'rgba(0,240,255,0.5)' }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <div className="project-metrics">
              <div className="metric">
                <div className="metric-value">50K+</div>
                <div className="metric-label">Records</div>
              </div>
              <div className="metric">
                <div className="metric-value">3</div>
                <div className="metric-label">Tools Used</div>
              </div>
              <div className="metric">
                <div className="metric-value">DAX</div>
                <div className="metric-label">Measures</div>
              </div>
              <div className="metric">
                <div className="metric-value">Drill</div>
                <div className="metric-label">Through Reports</div>
              </div>
            </div>

            <div style={{ marginTop: 20, textAlign: 'center' }}>
              <motion.a
                href="https://github.com/DHARANEESH530/order-performance-analysis-dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ fontSize: '0.75rem' }}
              >
                <span>🔗 View on GitHub</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
