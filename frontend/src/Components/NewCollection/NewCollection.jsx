import React, { useEffect, useState } from 'react'
import './NewCollection.css'
import Item from '../Item/Item'

const NewCollection = () => {
  const [new_collection, setNew_collection] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:4000/newcollections')
      .then((response) => response.json())
      .then((data) => {
        setNew_collection(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error fetching new collections:', error)
        setLoading(false)
      })
  }, [])

  return (
    <div className='new-collection'>
      <div className='collection-header'>
        <div className='header-badge'>
          <span>NEW ARRIVALS</span>
        </div>
        <h1>Latest Footwear Collection</h1>
        <p className='collection-subtitle'>
          Discover our newest styles featuring innovative designs and premium comfort technology
        </p>
        <div className='header-divider'></div>
      </div>

      {loading ? (
        <div className='loading-container'>
          <div className='loading-spinner'></div>
          <p>Loading new arrivals...</p>
        </div>
      ) : (
        <div className='collection-grid'>
          {new_collection.map((item, i) => {
            return (
              <Item 
                key={i}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
                category={item.category}
              />
            )
          })}
        </div>
      )}

      <div className='collection-cta'>
        <p>Can't find what you're looking for?</p>
        <button className='view-all-btn'>View All Products</button>
      </div>
    </div>
  )
}

export default NewCollection