import { useEffect } from 'react'
import ParticleBackground from './components/ParticleBackground'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import EducationTimeline from './components/EducationTimeline'
import AchievementsSection from './components/AchievementsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    // Remove default Vite styles
    const defaultStyle = document.getElementById('vite-css')
    if (defaultStyle) defaultStyle.remove()
  }, [])

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationTimeline />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
