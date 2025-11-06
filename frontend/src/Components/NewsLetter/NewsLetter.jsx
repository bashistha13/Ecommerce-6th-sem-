import React, { useState } from 'react'
import './NewsLetter.css?v=1.0.1'

const NewsLetter = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      // Simulate subscription success
      setIsSubscribed(true)
      setEmail('')
      // In real app, you would make an API call here
      console.log('Subscribed with email:', email)
    }
  }

  return (
    <div className='news-letter'>
      <div className='newsletter-content'>
        {isSubscribed ? (
          <div className='success-message'>
            <div className='success-icon'>✓</div>
            <h2>Welcome to the StepStyle Family!</h2>
            <p>Your exclusive offers are on the way. Check your email for your first discount code.</p>
            <button 
              className='continue-shopping-btn'
              onClick={() => setIsSubscribed(false)}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className='newsletter-header'>
              <div className='offer-badge'>
                <span>EXCLUSIVE OFFER</span>
              </div>
              <h1>Step Up Your Style Game</h1>
              <p>Subscribe to unlock 15% off your first order + early access to new collections</p>
            </div>

            <form onSubmit={handleSubmit} className='newsletter-form'>
              <div className='input-container'>
                <input 
                  type="email" 
                  placeholder='Enter your email address' 
                  className='email-input'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type='submit' className='subscribe-button'>
                  <span>Get My Discount</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </form>

            <div className='newsletter-features'>
              <div className='feature'>
                <span className='feature-icon'>🎁</span>
                <span>First-order discount</span>
              </div>
              <div className='feature'>
                <span className='feature-icon'>👟</span>
                <span>New collection alerts</span>
              </div>
              <div className='feature'>
                <span className='feature-icon'>💎</span>
                <span>VIP sales & offers</span>
              </div>
            </div>

            <p className='privacy-note'>We respect your privacy. Unsubscribe at any time.</p>
          </>
        )}
      </div>
    </div>
  )
}

export default NewsLetter