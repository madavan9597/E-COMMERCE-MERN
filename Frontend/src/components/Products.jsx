import React from 'react'
import Rating from './Rating'
import { Link } from 'react-router-dom'

const Products = ({ product }) => {
  return (
      <Link to={`/product/${product._id}`}>
          <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={product.image}
      alt={product.name}  className='h-[500px]'/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">{product.name}</h2>
    <p className='line-clamp-2 mb-5  '>{product.description}</p>
    <h3 className='card-title badge badge-secondary'>
        ${product.price}
    </h3>
    <Rating value={product.rating} text={product.numReviews}/>
  </div>
</div>
      </Link>
  )
}

export default Products