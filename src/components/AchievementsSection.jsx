import { motion } from 'framer-motion'

const achievements = [
  {
    emoji: '🏑',
    title: 'SGFI Nationals – Tamil Nadu Hockey',
    desc: 'Represented Tamil Nadu Hockey team in SGFI Nationals twice, competing at the national level.',
  },
  {
    emoji: '🏆',
    title: 'Junior Academic Nationals',
    desc: 'Participated in Junior Academic Nationals, showcasing athletic talent and teamwork.',
  },
  {
    emoji: '🥇',
    title: 'State-Level Tournaments',
    desc: 'Participated in multiple State-level tournaments, demonstrating consistent performance.',
  },
]

export default function AchievementsSection() {
  return (
    <section className="achievements" id="achievements">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Sports Achievements
        </motion.h2>

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <motion.div
              key={i}
              className="achievement-card"
              initial={{ opacity: 0, y: 60, rotateX: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.15, type: 'spring' }}
            >
              <motion.div
                className="achievement-card-inner"
                whileHover={{
                  scale: 1.03,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
              >
                <motion.span
                  className="achievement-emoji"
                  animate={{ rotate: [0, -10, 10, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  {a.emoji}
                </motion.span>
                <h3 className="achievement-title">{a.title}</h3>
                <p className="achievement-desc">{a.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
