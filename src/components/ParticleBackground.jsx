import { useCallback } from 'react'
import {Particles } from '@tsparticles/react'
import { loadSlim } from 'tsparticles-slim'

export default function ParticleBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine)
  }, [])

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      options={{
        fullScreen: false,
        background: { color: { value: 'transparent' } },
        fpsLimit: 60,
        particles: {
          color: { value: ['#00f0ff', '#7b2ff7', '#ff2d95'] },
          links: {
            color: '#00f0ff',
            distance: 150,
            enable: true,
            opacity: 0.12,
            width: 1,
            triangles: { enable: true, color: '#0f0f2e', opacity: 0.02 },
          },
          move: {
            enable: true,
            speed: 0.6,
            direction: 'none',
            random: true,
            straight: false,
            outModes: { default: 'bounce' },
          },
          number: { value: 80, density: { enable: true, area: 1000 } },
          opacity: { value: { min: 0.15, max: 0.5 } },
          shape: { type: 'circle' },
          size: { value: { min: 1, max: 3 } },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'grab' },
            resize: true,
          },
          modes: {
            grab: { distance: 180, links: { opacity: 0.3, color: '#00f0ff' } },
          },
        },
        detectRetina: true,
      }}
    />
  )
}
