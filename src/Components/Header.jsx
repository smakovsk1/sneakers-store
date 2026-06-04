import React, { Component } from 'react';
import { Container, Nav, Navbar, Form, Button, FormControl } from "react-bootstrap";
import logo from './logo513.png';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useSearchParams } from "react-router-dom";

import Catalog from '../Pages/Catalog';
import Order from '../Pages/Order';
import About from '../Pages/About';
import ProductPage from '../Pages/ProductPage';
import Cart from '../Pages/Cart';
import { CartProvider, useCart } from '../context/CartContext';

function SearchBar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [input, setInput] = React.useState(searchParams.get('search') || '');

  const handleSearch = () => {
    navigate(`/?search=${encodeURIComponent(input.trim())}&page=1`);
  };

  return (
    <Form className="d-flex" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
      <FormControl
        type="text"
        placeholder="Search..."
        className="me-sm-2"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <Button variant="outline-info" onClick={handleSearch}>Search</Button>
    </Form>
  );
}

function CartIcon() {
  const { totalCount } = useCart();
  return (
    <Nav.Link as={Link} to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <span style={{ fontSize: 20 }}>🛒</span>
      {totalCount > 0 && (
        <span style={{
          position: 'absolute', top: 2, right: -4,
          background: '#e8ff00', color: '#111',
          borderRadius: '50%', width: 18, height: 18,
          fontSize: 10, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {totalCount}
        </span>
      )}
    </Nav.Link>
  );
}

function AppRoutes() {
  return (
    <>
      <Navbar collapseOnSelect expand="md" bg="dark" variant="dark" style={{ borderBottom: '2px solid #333' }}>
        <Container>
          <Navbar.Brand as={Link} to="/">
            <img src={logo} height="40" width="40" className="d-inline-block align-top" alt="Logo" />
            <span className="ms-2 fw-semibold align-middle">Sneakers Store</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Catalog</Nav.Link>
              <Nav.Link as={Link} to="/order">Order & delivery</Nav.Link>
              <Nav.Link as={Link} to="/about">About Us</Nav.Link>
            </Nav>
            <div className="d-flex align-items-center gap-3">
              <SearchBar />
              <CartIcon />
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/order" element={<Order />} />
        <Route path="/about" element={<About />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default class Header extends Component {
  render() {
    return (
      <Router>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </Router>
    );
  }
}
