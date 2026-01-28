import React, { useEffect, useState } from 'react'
import './Hero.css'

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className={`hero ${isVisible ? 'visible' : ''}`}>
      <div className="logo-container">
        <div className="logo">Cԋαι Cυʅƚυɾҽ</div>
        {/* <div className="logo-subtitle">Royal Chai</div> */}
        <div className="logo-underline"></div>
      </div>

      <h1 className="tagline">Brew the Royal Tradition</h1>

      <div className="brand-description">
        <p>
          Experience the exquisite taste of premium instant chai tea, 
          crafted with centuries-old recipes from royal Indian households. 
          Each cup brings you the warmth of tradition and the elegance of royalty.
        </p>
      </div>

      <div className="launching-badge">
        <div className="badge-glow"></div>
        <span className="badge-text">Launching Soon</span>
        <div className="badge-pulse"></div>
      </div>

      <div className="ornamental-divider">
        <div className="divider-line"></div>
        <div className="divider-diamond"></div>
        <div className="divider-line"></div>
      </div>
    </section>
  )
}

export default Hero
