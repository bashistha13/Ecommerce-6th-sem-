import React from 'react'
import './Hero.css'
import arrow_icon from '../Assets/arrow.png'
import hero_image from '../Assets/hero_image.png'

const Hero = () => {
  return (
    <div className='hero'>
        <div className='hero-left'>
            <div className='hero-badge'>
                <span>🔥 JUST LAUNCHED</span>
            </div>
            <h2>STEP INTO THE FUTURE OF FOOTWEAR</h2>
            <div className='hero-text-container'>
                <p className='hero-collection'>Premium Footwear</p>
                <p className='hero-tagline'>For Every Step You Take</p>
            </div>
            <div className='hero-description'>
                <p>Discover our new collection of innovative shoes combining style, comfort, and cutting-edge technology.</p>
            </div>
            <div className='hero-latest-btn'>
                <div>Explore Collection</div>
                <img src={arrow_icon} alt='arrow'/>
            </div>
            <div className='hero-features'>
                <div className='feature'>
                    <span className='feature-icon'>✓</span>
                    <span>Free Shipping</span>
                </div>
                <div className='feature'>
                    <span className='feature-icon'>✓</span>
                    <span>30-Day Returns</span>
                </div>
                <div className='feature'>
                    <span className='feature-icon'>✓</span>
                    <span>Size Guarantee</span>
                </div>
            </div>
        </div>
        <div className='hero-right'>
            <img src={hero_image} alt="Premium Shoes Collection" className='hero-image' />
            <div className='hero-image-overlay'>
                <div className='overlay-text'>
                    <span>NEW</span>
                    <span>2025</span>
                    <span>COLLECTION</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero
