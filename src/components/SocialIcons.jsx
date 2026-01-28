import React from 'react'
import './SocialIcons.css'

const SocialIcons = () => {
  const socials = [
    { name: 'Instagram', icon: '📷', url: '#' },
    { name: 'Facebook', icon: '👤', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
  ]

  return (
    <section className="social-section">
      <h3>Follow Our Journey</h3>
      
      <div className="social-icons">
        {socials.map((social, index) => (
          <a
            key={index}
            href={social.url}
            className="social-link"
            aria-label={social.name}
            title={social.name}
          >
            <span className="icon">{social.icon}</span>
            <span className="social-name">{social.name}</span>
          </a>
        ))}
      </div>

      <div className="royal-quote">
        <div className="quote-mark">"</div>
        <p>Where tradition meets excellence, every cup tells a royal story</p>
        <div className="quote-mark closing">"</div>
      </div>
    </section>
  )
}

export default SocialIcons
