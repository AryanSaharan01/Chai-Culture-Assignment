import React, { useState, useEffect } from 'react'
import './Navbar.css'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => handleNavClick('hero')}>
          <span className="logo-icon">🍵</span>
          <span className="logo-text">Cԋαι Cυʅƚυɾҽ</span>
        </div>

        {/* Desktop Navigation */}
        <ul className="nav-menu">
          <li className="nav-item">
            <button className="nav-link" onClick={() => handleNavClick('hero')}>
              Home
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => handleNavClick('signup')}>
              Get Early Access
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => handleNavClick('social')}>
              Follow Us
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link cta-btn" onClick={() => handleNavClick('signup')}>
              Notify Me
            </button>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <div
          className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Mobile Navigation */}
        <ul className={`nav-menu-mobile ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="nav-item-mobile">
            <button className="nav-link-mobile" onClick={() => handleNavClick('hero')}>
              Home
            </button>
          </li>
          <li className="nav-item-mobile">
            <button className="nav-link-mobile" onClick={() => handleNavClick('signup')}>
              Get Early Access
            </button>
          </li>
          <li className="nav-item-mobile">
            <button className="nav-link-mobile" onClick={() => handleNavClick('social')}>
              Follow Us
            </button>
          </li>
          <li className="nav-item-mobile">
            <button className="nav-link-mobile cta-btn-mobile" onClick={() => handleNavClick('signup')}>
              Notify Me
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
