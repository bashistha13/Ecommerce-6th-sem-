import React, { useContext, useState } from 'react'
import "./ProductDisplay.css"
import star_icon from "../Assets/star_icon.png"
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = (props) => {
    const { product } = props
    const { addToCart } = useContext(ShopContext)
    const [selectedSize, setSelectedSize] = useState('')
    const [mainImage, setMainImage] = useState(product.image)

    const shoeSizes = ['US 6', 'US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12']

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size before adding to cart')
            return
        }
        addToCart(product.id, selectedSize)
    }

    return (
        <div className='productdisplay'>
            <div className="productdisplay-left">
                <div className="productdisplay-img-list">
                    <img 
                        src={product.image} 
                        alt={`${product.name} view 1`} 
                        onClick={() => setMainImage(product.image)}
                        className={mainImage === product.image ? 'active' : ''}
                    />
                    <img 
                        src={product.image} 
                        alt={`${product.name} view 2`}
                        onClick={() => setMainImage(product.image)}
                        className={mainImage === product.image ? 'active' : ''}
                    />
                    <img 
                        src={product.image} 
                        alt={`${product.name} view 3`}
                        onClick={() => setMainImage(product.image)}
                        className={mainImage === product.image ? 'active' : ''}
                    />
                    <img 
                        src={product.image} 
                        alt={`${product.name} view 4`}
                        onClick={() => setMainImage(product.image)}
                        className={mainImage === product.image ? 'active' : ''}
                    />
                </div>
                <div className="productdisplay-img">
                    <img 
                        className='productdisplay-main-img' 
                        src={mainImage} 
                        alt={product.name} 
                    />
                    {product.old_price && (
                        <div className="discount-badge">
                            -{Math.round((1 - product.new_price / product.old_price) * 100)}%
                        </div>
                    )}
                </div>
            </div>
            
            <div className="productdisplay-right">
                <div className="product-badge">
                    <span>BEST SELLER</span>
                </div>
                
                <h1>{product.name}</h1>
                
                <div className="productdisplay-right-star">
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <img src={star_icon} alt="star" />
                    <p>({122} reviews)</p>
                </div>

                <div className="productdisplay-right-prices">
                    <div className="productdisplay-right-price-new">
                        ${product.new_price}
                    </div>
                    {product.old_price && (
                        <div className="productdisplay-right-price-old">
                            ${product.old_price}
                        </div>
                    )}
                </div>

                <div className="productdisplay-right-description">
                    Experience unparalleled comfort and style with our premium footwear. 
                    Crafted with advanced cushioning technology and breathable materials 
                    for all-day wear. Perfect for both casual outings and active lifestyles.
                </div>

                <div className="product-features">
                    <div className="feature">
                        <span className="feature-icon">✓</span>
                        <span>Premium cushioning</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">✓</span>
                        <span>Breathable materials</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">✓</span>
                        <span>Durable construction</span>
                    </div>
                </div>

                <div className="productdisplay-right-size">
                    <h2>Select Size</h2>
                    <div className="productdisplay-right-sizes">
                        {shoeSizes.map((size) => (
                            <div 
                                key={size}
                                className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="size-guide-link">
                    <a href="#size-guide">Unsure about size? Check our size guide</a>
                </div>

                <button 
                    className={`add-to-cart-btn ${!selectedSize ? 'disabled' : ''}`}
                    onClick={handleAddToCart}
                    disabled={!selectedSize}
                >
                    <span>ADD TO CART</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>

                <div className="product-features-footer">
                    <div className="feature-item">
                        <span className="feature-icon">🚚</span>
                        <span>Free shipping & returns</span>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">↩️</span>
                        <span>30-day comfort guarantee</span>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">👟</span>
                        <span>Size exchange available</span>
                    </div>
                </div>

                <div className="productdisplay-right-category">
                    <span><strong>Category:</strong> {product.category || "Women's Footwear, Sneakers"}</span>
                </div>
                <div className="productdisplay-right-tags">
                    <span><strong>Tags:</strong> Comfort, Athletic, Casual, Premium</span>
                </div>
            </div>
        </div>
    )
}

export default ProductDisplay