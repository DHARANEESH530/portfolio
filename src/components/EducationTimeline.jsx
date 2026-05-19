import { motion } from 'framer-motion'

const educationData = [
  {
    year: '2024 – 2026',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'AVS College of Arts and Science, Salem, TN',
    score: 'CGPA: 7.6',
    type: 'Expected 2026',
  },
  {
    year: '2020 – 2023',
    degree: 'B.Sc Computer Science with Data Analytics',
    institution: 'Dr. N.G.P Arts and Science College, Coimbatore, TN',
    score: 'CGPA: 7.1',
    type: '',
  },
  {
    year: '2020',
    degree: 'Higher Secondary Education (12th)',
    institution: 'HSE Board',
    score: '68%',
    type: '',
  },
  {
    year: '2018',
    degree: 'Secondary School (10th)',
    institution: 'SSLC Board',
    score: '93%',
    type: '',
  },
]

export default function EducationTimeline() {
  return (
    <section className="education" id="education">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Education
        </motion.h2>

        <div className="timeline">
          {educationData.map((edu, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                type: 'spring',
                stiffness: 100,
              }}
            >
              <motion.div
                className="timeline-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.15 + 0.1, type: 'spring' }}
              />
              <div className="timeline-content">
                <span className="timeline-year">
                  {edu.year} {edu.type && `• ${edu.type}`}
                </span>
                <h3 className="timeline-degree">{edu.degree}</h3>
                <p className="timeline-institution">{edu.institution}</p>
                <span className="timeline-score">🎓 {edu.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
