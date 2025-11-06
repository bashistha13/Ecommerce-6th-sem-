import React from 'react'
import './Footer.css?v=1.0.1'
import footer_logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pintrest_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
        <div className='footer-content'>
          <div className='footer-main'>
            <div className='footer-logo'>
                <img src={footer_logo} alt="StepStyle Logo" />
                <p>STEPSTYLE</p>
            </div>
            <p className='footer-tagline'>Step into Style, Walk in Comfort</p>
            
            <div className='footer-social-icon'>
                <div className='footer-icons-container'>
                    <img src={instagram_icon} alt='Instagram' />
                </div>
                <div className='footer-icons-container'>
                    <img src={pintrest_icon} alt='Pinterest' />
                </div>
                <div className='footer-icons-container'>
                    <img src={whatsapp_icon} alt='WhatsApp' />
                </div>
            </div>
          </div>

          <div className='footer-links-section'>
            <div className='footer-links-column'>
              <h4>Shop</h4>
              <ul className='footer-links'>
                  <li>Sneakers</li>
                  <li>Boots</li>
                  <li>Sandals</li>
                  <li>Formal</li>
                  <li>Sports</li>
              </ul>
            </div>
            
            <div className='footer-links-column'>
              <h4>Support</h4>
              <ul className='footer-links'>
                  <li>Size Guide</li>
                  <li>Shipping Info</li>
                  <li>Returns</li>
                  <li>Care Guide</li>
                  <li>FAQ</li>
              </ul>
            </div>
            
            <div className='footer-links-column'>
              <h4>Company</h4>
              <ul className='footer-links'>
                  <li>About Us</li>
                  <li>Stores</li>
                  <li>Careers</li>
                  <li>Contact</li>
                  <li>Blog</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className='footer-divider'></div>
        <div className='footer-copyright'>
            <p>© 2025 StepStyle Footwear. All rights reserved.</p>
            <div className='footer-legal'>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Cookie Policy</span>
            </div>
        </div>
    </div>
  )
}

export default Footer