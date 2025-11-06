import React from 'react'
import './Offers.css?v=1.0.1'
import exclusive_image from '../Assets/exclusive_image.png'

const Offers = () => {
  return (
    <div className='offers'>
        <div className='offers-container'>
            <div className='offers-left'>
                <div className='offer-badge'>
                    <span>LIMITED TIME OFFER</span>
                </div>
                <h1>Premium</h1>
                <h1 className='gradient-text'>Footwear Deals</h1>
                <p className='offer-subtitle'>EXCLUSIVE DISCOUNTS ON BEST-SELLING SHOES</p>
                <div className='offer-features'>
                    <div className='feature'>
                        <span className='feature-icon'>🎯</span>
                        <span>Up to 40% Off</span>
                    </div>
                    <div className='feature'>
                        <span className='feature-icon'>🚚</span>
                        <span>Free Shipping</span>
                    </div>
                    <div className='feature'>
                        <span className='feature-icon'>↩️</span>
                        <span>Easy Returns</span>
                    </div>
                </div>
                <button className='cta-button'>
                    <span>Shop Exclusive Deals</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
                <p className='offer-note'>Offer valid until supplies last. Limited quantities available.</p>
            </div>
            <div className='offers-right'>
                <div className='image-container'>
                    <img src={exclusive_image} alt='Premium Shoe Collection' className='offer-image'/>
                    <div className='floating-tag'>
                        <span>BEST SELLER</span>
                    </div>
                    <div className='discount-circle'>
                        <span>40%</span>
                        <span>OFF</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Offers