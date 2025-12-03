import React from 'react'
import { Card } from 'react-bootstrap'
import Rating from './Rating'

import{ Link } from 'react-router-dom'

function Product({ product }) {
  return (
    <Card className="my-2 p-2 rounded h-100 product-card">
        <Link to={`/product/${product._id}`}>
            {product.countInStock === 0 && (
                <div className="stock-badge" aria-hidden="false">Out of Stock</div>
            )}
            <Card.Img src={product.image} className="product-image" />
        </Link>


        <Card.Body>
            <Link to={`/product/${product._id}`} style={{ textDecoration: 'none' }}>
                <Card.Title as="div">
                    <strong>{product.name}</strong>
                </Card.Title>
            </Link>
            <div style={{ marginTop: '8px', marginBottom: '8px' }}>
                <Rating value={product.rating} text={`${product.numReviews} reviews`} />
            </div>
            <Card.Text as="h3" style={{ marginTop: '8px', marginBottom: '0' }}>
                ₱{product.price.toLocaleString('en-PH')}
            </Card.Text>
        </Card.Body>

    </Card>
  )
}

export default Product
