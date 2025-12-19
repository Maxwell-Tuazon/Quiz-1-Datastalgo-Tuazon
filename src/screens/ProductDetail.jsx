import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import productsFallback from '../products'
import axios from 'axios'
import { Row, Col, Image, Button, Card, Form, Alert, Spinner } from 'react-bootstrap'
import Rating from '../components/Rating'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_URL || ''
    if (!apiBase) {
      const p = productsFallback.find(p => String(p._id) === String(id))
      setProduct(p)
      return
    }
    setLoading(true)
    axios.get(`${apiBase.replace(/\/$/, '')}/products/${id}/`)
      .then(res => {
        const p = res.data
        if (p) p._id = p._id || String(p.id)
        setProduct(p)
        setLoading(false)
      })
      .catch(err => {
        setError(err.response?.data || err.message || 'Not found')
        setLoading(false)
      })
  }, [id])

  const handleBack = () => {
    try {
      // If there is a usable history, go back; otherwise navigate to products
      if (window && window.history && window.history.length > 1) {
        navigate(-1)
      } else {
        navigate('/products')
      }
    } catch (err) {
      navigate('/products')
    }
  }

  if (loading) return <div className="text-center my-4"><Spinner animation="border" /></div>
  if (error) return (
    <div>
      <Button variant="light" onClick={handleBack} style={{ position: 'absolute', left: 10, top: 10 }}>
        {'<- Back'}
      </Button>
      <h2>Error: {error}</h2>
    </div>
  )

  if (!product) {
    return (
      <div>
        <Button variant="light" onClick={handleBack} style={{ position: 'absolute', left: 10, top: 10 }}>
            {'<- Back'}
          </Button>
        <h2>Product not found</h2>
      </div>
    )
  }

  return (
    <div style={{ position: 'relative', paddingTop: 10 }}>
      <Button
        variant="light"
        onClick={handleBack}
        style={{ position: 'absolute', left: 10, top: 10, zIndex: 10, fontSize: 16 }}
        aria-label="Go back"
      >
        {'<- Back'}
      </Button>

      <Row className="align-items-center">
        <Col md={6} className="text-center">
          <Image src={product.image} alt={product.name} fluid rounded />
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>{product.name}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">{product.brand} • {product.category}</Card.Subtitle>

              <div className="my-3">
                <Rating value={product.rating} text={`${product.numReviews} reviews`} color="#f8e825" />
              </div>

              <Card.Text>{product.description}</Card.Text>
              <h3>₱{product.price.toLocaleString('en-PH')}</h3>

              <div className="my-3">
                <strong>Stock: </strong>
                {product.countInStock > 0 ? (
                  <span>{product.countInStock} available</span>
                ) : (
                  <span className="text-danger">Out of stock</span>
                )}
              </div>

              {product.countInStock > 0 && (
                <Form.Group className="mb-3" controlId="qty">
                  <Form.Label>Quantity</Form.Label>
                  <Form.Select value={qty} onChange={e => setQty(Number(e.target.value))} style={{ maxWidth: 120 }}>
                    {Array.from({ length: product.countInStock }, (_, i) => i + 1).map(x => (
                      <option key={x} value={x}>{x}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              )}

              <div style={{ position: 'relative' }}>
                <Button
                  variant="primary"
                  disabled={product.countInStock === 0}
                  onClick={() => {
                    // Show a brief success message instead of redirecting
                    if (product.countInStock > 0) {
                      setShowSuccess(true)
                      setTimeout(() => setShowSuccess(false), 1800)
                    }
                  }}
                >
                  {product.countInStock === 0 ? 'Out of stock' : 'Add To Cart'}
                </Button>

                {showSuccess && (
                  <Alert
                    variant="success"
                    style={{ position: 'absolute', right: 0, top: '-2.5rem', zIndex: 20 }}
                  >
                    Added to cart successfully
                  </Alert>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default ProductDetail
