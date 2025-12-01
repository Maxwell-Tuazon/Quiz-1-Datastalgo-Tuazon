import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer>
      <Container>
        <Row>
          <Col className="text-center py-3">
            Tech Tac Tayag &copy; 2025
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
