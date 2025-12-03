import React, { useState } from 'react'
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom'

function Header() {
  const [hover, setHover] = useState(false)

  const brandStyle = {
    display: 'inline-block',
    padding: '4px 8px',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 4,
    cursor: 'pointer',
    
    background: hover ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
    transition: 'background 120ms ease',
    fontWeight: 600,
    fontSize: '1.05rem',
    letterSpacing: '0.3px',
  }

  const [navHover, setNavHover] = useState(false)

  const navLinkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 10px',
    borderRadius: 6,
    fontWeight: 600,
    color: 'rgba(255,255,255,0.95)',
    background: navHover ? 'rgba(255,255,255,0.06)' : 'transparent',
    transition: 'background 120ms ease',
    textDecoration: 'none',
  }

  return (
    <Navbar expand="lg" bg='primary' variant='dark' collapseOnSelect>
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{ textDecoration: 'none' }}
        >
          <span style={brandStyle}>A & F Computer Store</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              as={Link}
              to="/products"
              onMouseEnter={() => setNavHover(true)}
              onMouseLeave={() => setNavHover(false)}
              style={navLinkStyle}
            >
              <i className='fa-solid fa-cart-shopping' />
              <span>Product Listing</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header
