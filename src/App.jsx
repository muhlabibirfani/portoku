import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import InteractiveEffects from './components/InteractiveEffects'
import SpaceBackground from './components/SpaceBackground'

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <div className={`${dark ? 'dark ' : ''}season-autumn`}>
      <div className="relative bg-[#FAFAFA] dark:bg-[#1A1815] text-[#2A2825] dark:text-[#F0EDE8] min-h-screen transition-colors duration-300">
        <SpaceBackground />
        <InteractiveEffects />
        <Navbar dark={dark} setDark={setDark} />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
