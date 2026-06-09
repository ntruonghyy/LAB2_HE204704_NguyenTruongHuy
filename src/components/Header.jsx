import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap'
import { FaShoppingCart } from 'react-icons/fa'

function AppNavbar({ cartCount }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm shop-navbar">
      <Container>
        <Navbar.Brand href="#home" className="brand-logo">
          <span className="brand-mark">SF</span>
          <span className="brand-text">SHOP FASHION</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="shop-navbar-nav" />
        <Navbar.Collapse id="shop-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#men">Men</Nav.Link>
            <Nav.Link href="#women">Women</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
          <Button variant="outline-light" className="cart-button d-flex align-items-center gap-2">
            <FaShoppingCart />
            <span>Cart</span>
            <Badge bg="danger" pill>
              {cartCount}
            </Badge>
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
