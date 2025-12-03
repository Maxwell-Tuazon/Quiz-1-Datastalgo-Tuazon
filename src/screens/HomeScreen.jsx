import React from 'react'
import { Container, Row, Col, Image, Button } from 'react-bootstrap'

function HomeScreen() {
  return (
    <>
    <Container className="py-5">
      <Row className="align-items-center">
        <Col md={4} className="text-center mb-4">
          <Image src="/image.png" alt="Business logo" rounded fluid style={{ maxWidth: 200 }} />
        </Col>
        <Col md={8}>
          <h1>About A & F Computer Store</h1>
          <p className="lead">
            A & F Computer Store is a family-run shop providing quality computer components,
            accessories, and custom PC builds. We focus on honest advice, fair pricing, and
            dependable after-sales support for gamers, creators, and everyday users.
          </p>
          <p>
            Stop by one of our branches or follow our Facebook page for the latest product
            arrivals, promotions, and service announcements. We’re here to help you pick the
            right parts and build the system that fits your needs.
          </p>
          <p>
            <strong>Email: </strong>
            <a href="mailto:aandfbizz.sales@gmail.com">aandfbizz.sales@gmail.com</a>
          </p>

          <Button
            variant="primary"
            href="https://www.facebook.com/AnFBizz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit our Facebook Page
          </Button>
        </Col>
      </Row>
    </Container>

    <div
      className="site-banner mt-3"
      style={{
        width: '100%',
        height: '45vh',
        minHeight: 240,
        maxHeight: 700,
        backgroundImage: "url('/images/banner.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      role="img"
      aria-label="Store banner"
    />
    </>
  )
}

export default HomeScreen
