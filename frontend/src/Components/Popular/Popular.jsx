import React, { useEffect, useState } from 'react';
import './Popular.css';
import Item from '../Item/Item';

const Popular = () => {
  const [popularProducts, setPopularProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/popularinwomen')
      .then((response) => response.json())
      .then((data) => {
        setPopularProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching popular products:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className='popular'>
      <div className='popular-header'>
        <div className='popular-badge'>
          <span>CUSTOMER FAVORITES</span>
        </div>
        <h1>Trending Women's Footwear</h1>
        <p className='popular-subtitle'>
          Discover the most-loved styles that are turning heads this season
        </p>
        <div className='popular-divider'></div>
      </div>

      {loading ? (
        <div className='loading-container'>
          <div className='loading-spinner'></div>
          <p>Loading trending styles...</p>
        </div>
      ) : (
        <div className='popular-grid'>
          {popularProducts.map((item, i) => {
            return (
              <Item 
                key={i} 
                id={item.id} 
                name={item.name} 
                image={item.image} 
                new_price={item.new_price} 
                old_price={item.old_price}
                category={item.category || "Women's Shoes"}
              />
            );
          })}
        </div>
      )}

      <div className='popular-cta'>
        <p>Love these styles? Explore our complete women's collection</p>
        <button className='explore-btn'>View All Women's Shoes</button>
      </div>
    </div>
  );
};

export default Popular;