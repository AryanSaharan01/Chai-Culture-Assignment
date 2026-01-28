import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import EmailSignup from './components/EmailSignup.jsx'
import SocialIcons from './components/SocialIcons.jsx'
import ParallaxLayer from './components/ParallaxLayer.jsx'
import './App.css'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <Navbar />
      <ParallaxLayer scrollY={scrollY} speed={0.5} className="parallax-bg-1" />
      <ParallaxLayer scrollY={scrollY} speed={0.3} className="parallax-bg-2" />
      <ParallaxLayer scrollY={scrollY} speed={0.7} className="parallax-pattern" />
      
      <div className="content-wrapper">
        <section id="hero">
          <Hero />
        </section>
        <section id="signup">
          <EmailSignup />
        </section>
        <section id="social">
          <SocialIcons />
        </section>
        
        <footer className="footer">
          <p>&copy; 2026 Royal Chai. All rights reserved.</p>
        </footer>
      </div>

      <div className="floating-elements">
        <div className="tea-leaf leaf-1" style={{ transform: `translateY(${scrollY * 0.2}px) rotate(${scrollY * 0.1}deg)` }}></div>
        <div className="tea-leaf leaf-2" style={{ transform: `translateY(${scrollY * 0.15}px) rotate(${-scrollY * 0.1}deg)` }}></div>
        <div className="tea-leaf leaf-3" style={{ transform: `translateY(${scrollY * 0.25}px) rotate(${scrollY * 0.15}deg)` }}></div>
      </div>
    </div>
  )
}

export default App
