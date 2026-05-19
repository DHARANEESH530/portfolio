import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi'
import * as THREE from 'three'

function Globe() {
  const globeRef = useRef()
  const markerRef = useRef()

  const pointsGeo = useMemo(() => {
    const positions = []
    for (let i = 0; i < 2000; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = 2 * Math.PI * Math.random()
      const r = 2.01
      positions.push(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi))
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geo
  }, [])

  const markerPos = useMemo(() => {
    const lat = 11 * (Math.PI / 180)
    const lng = 79 * (Math.PI / 180)
    const r = 2.05
    return [r * Math.cos(lat) * Math.cos(lng), r * Math.sin(lat), r * Math.cos(lat) * Math.sin(lng)]
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (globeRef.current) globeRef.current.rotation.y = t * 0.1
    if (markerRef.current) markerRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.2)
  })

  return (
    <group ref={globeRef}>
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial color="#0a0a2e" transparent opacity={0.6} metalness={0.1} roughness={0.8} />
      </Sphere>
      <Sphere args={[2.005, 32, 32]}>
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.06} />
      </Sphere>
      <points geometry={pointsGeo}>
        <pointsMaterial color="#00f0ff" size={0.015} transparent opacity={0.5} sizeAttenuation />
      </points>
      <group position={markerPos}>
        <mesh ref={markerRef}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#ff2d95" emissive="#ff2d95" emissiveIntensity={2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.08, 0.14, 32]} />
          <meshBasicMaterial color="#ff2d95" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
        <Html distanceFactor={6} position={[0.2, 0.2, 0]} style={{ pointerEvents: 'none' }}>
          <div style={{
            background: 'rgba(10,10,26,0.85)', border: '1px solid rgba(0,240,255,0.3)',
            borderRadius: 8, padding: '6px 12px', whiteSpace: 'nowrap', fontSize: 11,
            color: '#00f0ff', fontFamily: 'Orbitron, monospace', letterSpacing: 1,
          }}>
            📍 Tamil Nadu, India
          </div>
        </Html>
      </group>
    </group>
  )
}

function GlobeScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 5, 10]} intensity={0.8} color="#00f0ff" />
      <pointLight position={[-10, -5, -10]} intensity={0.4} color="#7b2ff7" />
      <Globe />
    </Canvas>
  )
}

export default function ContactSection() {
  const contacts = [
    { icon: <FiPhone />, label: '+91-9384904938', href: 'tel:+919384904938' },
    { icon: <FiMail />, label: 'dharaneesh20024@gmail.com', href: 'mailto:dharaneesh20024@gmail.com' },
    { icon: <FiLinkedin />, label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/dharaneesh-p-b91551336/' },
    { icon: <FiGithub />, label: 'GitHub – Project Dashboard', href: 'https://github.com/DHARANEESH530/order-performance-analysis-dashboard' },
    { icon: <FiMapPin />, label: 'Tamil Nadu, India', href: '#' },
  ]

  return (
    <section className="contact" id="contact">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-grid">
          <motion.div
            className="globe-container"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <GlobeScene />
          </motion.div>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3>Let&apos;s Connect</h3>
            <p>
              I&apos;m open to opportunities in data analytics. Feel free to reach out
              if you&apos;d like to discuss potential collaborations or just say hello!
            </p>

            <div className="contact-links">
              {contacts.map((c, i) => (
                <motion.a
                  key={i}
                  href={c.href}
                  className="contact-link"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  whileHover={{ x: 8, borderColor: 'rgba(0,240,255,0.3)' }}
                >
                  <span className="contact-link-icon">{c.icon}</span>
                  {c.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
