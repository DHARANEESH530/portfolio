import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
import { motion } from 'framer-motion'

const skills = [
  { name: 'Excel', level: 90, color: '#217346' },
  { name: 'Power BI', level: 85, color: '#F2C811' },
  { name: 'Tableau', level: 80, color: '#E97627' },
  { name: 'SQL', level: 85, color: '#00f0ff' },
  { name: 'Python', level: 70, color: '#3776AB' },
  { name: 'MongoDB', level: 55, color: '#47A248' },
  { name: 'MySQL', level: 80, color: '#4479A1' },
  { name: 'HTML', level: 60, color: '#E34F26' },
]

function SkillCard3D({ skill, index, total }) {
  const meshRef = useRef()
  const angle = (index / total) * Math.PI * 2
  const radius = 3.5

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.3
    const a = angle + t
    meshRef.current.position.x = Math.cos(a) * radius
    meshRef.current.position.z = Math.sin(a) * radius
    meshRef.current.position.y = Math.sin(a * 2) * 0.3
    meshRef.current.rotation.y = -a + Math.PI
  })

  return (
    <group ref={meshRef}>
      <RoundedBox args={[1.8, 1.1, 0.1]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#0f0f2e" transparent opacity={0.85} metalness={0.3} roughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[1.7, 0.06, 0.12]} radius={0.03} position={[0, -0.3, 0.02]}>
        <meshStandardMaterial color="#1a1a3a" />
      </RoundedBox>
      <RoundedBox
        args={[1.7 * (skill.level / 100), 0.06, 0.13]}
        radius={0.03}
        position={[(1.7 * (skill.level / 100) - 1.7) / 2, -0.3, 0.03]}
      >
        <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.5} />
      </RoundedBox>
      <Text position={[0, 0.15, 0.07]} fontSize={0.18} color="#e8e8f0" anchorX="center" anchorY="middle" maxWidth={1.6}>
        {skill.name}
      </Text>
      <Text position={[0.7, -0.3, 0.07]} fontSize={0.1} color={skill.color} anchorX="right" anchorY="middle">
        {skill.level}%
      </Text>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#00f0ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.5} color="#7b2ff7" />
      {skills.map((skill, i) => (
        <SkillCard3D key={skill.name} skill={skill} index={i} total={skills.length} />
      ))}
    </>
  )
}

const skillCategories = [
  { title: 'Data Analysis & Visualization', items: ['Excel (Advanced – Pivot Tables, KPIs)', 'Power BI', 'Tableau'], icon: '📊' },
  { title: 'Database & Querying', items: ['SQL', 'MySQL', 'MongoDB (Basics)'], icon: '🗄️' },
  { title: 'Programming', items: ['Python', 'HTML (Basics)'], icon: '💻' },
]

export default function SkillsSection() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Technical Skills
        </motion.h2>

        <motion.div
          className="skills-canvas-container"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Canvas camera={{ position: [0, 1.5, 6], fov: 50 }}>
            <Scene />
          </Canvas>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="skill-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
            >
              <div className="skill-icon">{cat.icon}</div>
              <div className="skill-name">{cat.title}</div>
              {cat.items.map((item) => {
                const sk = skills.find((s) => item.startsWith(s.name))
                return (
                  <div key={item} style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: '0.8rem', color: '#8888aa', marginBottom: 4 }}>{item}</div>
                    {sk && (
                      <div className="skill-bar-container">
                        <motion.div
                          className="skill-bar"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${sk.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.3 + i * 0.2, ease: [0.4, 0, 0.2, 1] }}
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
