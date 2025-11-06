import React from 'react';
import './Item.css';
import { Link } from 'react-router-dom'

const Item = (props) => {
  return (
    <div className='item'>
      <Link to={`/product/${props.id}`}>
        <div className='item-image-container'>
          <img src={props.image} alt={props.name} className='item-image' />
          <div className='item-overlay'>
            <span className='view-details'>View Details</span>
          </div>
          {props.old_price && (
            <div className='discount-badge'>
              -{Math.round((1 - props.new_price / props.old_price) * 100)}%
            </div>
          )}
        </div>
      </Link>
      <div className='item-content'>
        <p className='item-name'>{props.name}</p>
        <div className='item-category'>{props.category || 'Sneakers'}</div>
        <div className='item-prices'>
          <div className='item-price-new'>
            ${props.new_price}
          </div>
          {props.old_price && (
            <div className='item-price-old'>
              ${props.old_price}
            </div>
          )}
        </div>
        <div className='item-features'>
          <span className='feature-tag'>Free Shipping</span>
          <span className='feature-tag'>30-Day Returns</span>
        </div>
      </div>
    </div>
  );
};

export default Item;