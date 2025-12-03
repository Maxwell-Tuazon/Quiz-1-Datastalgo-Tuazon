import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer>
      {/* Colored footer bar with store name and copyright inside */}
      <div className="bg-primary text-white" style={{ paddingTop: 12, paddingBottom: 12 }}>
        <Container>
          <Row className="align-items-center">
            <Col xs={12} md={6} className="text-center text-md-start">
              <strong>A & F Computer Store</strong>
            </Col>
            <Col xs={12} md={6} className="text-center text-md-end small">
              &copy; 2025 A & F Computer Store
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
