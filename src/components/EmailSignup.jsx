import React, { useState } from 'react'
import './EmailSignup.css'

const EmailSignup = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('success')
      setEmail('')
      
      setTimeout(() => {
        setStatus('')
      }, 3000)
    } else {
      setStatus('error')
      
      setTimeout(() => {
        setStatus('')
      }, 3000)
    }
  }

  return (
    <section className="email-signup">
      <h2>Be the First to Experience Royalty</h2>
      <p className="signup-subtitle">
        Join our exclusive list and receive a special launch offer
      </p>

      <form onSubmit={handleSubmit} className="signup-form">
        <div className="input-wrapper">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="email-input"
            required
          />
          <button type="submit" className="submit-btn">
            Notify Me
          </button>
        </div>

        {status === 'success' && (
          <p className="status-message success">
            ✓ Thank you! We'll notify you when we launch.
          </p>
        )}
        
        {status === 'error' && (
          <p className="status-message error">
            ✗ Please enter a valid email address.
          </p>
        )}
      </form>

      <div className="tea-icons">
        <div className="tea-icon">☕</div>
        <div className="tea-icon">🍵</div>
        <div className="tea-icon">☕</div>
      </div>
    </section>
  )
}

export default EmailSignup
