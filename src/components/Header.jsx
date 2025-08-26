import { Navbar, Nav, Container, Badge, NavDropdown } from "react-bootstrap";
import { FaShoppingCart, FaUser , FaBook, FaHome} from "react-icons/fa";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import { FaPenToSquare } from "react-icons/fa6";

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
  return (
    <>
      <Navbar 
      expand="lg"
      collapseOnSelect
      style={{ backgroundColor: '#a199d2ff'}}
      variant="dark"
>
        <Container>
          <Navbar.Brand>
            <FaBook/>
             MyBook
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar" />
          <Navbar.Collapse id="navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">
            <FaHome /> Home
          </Nav.Link>
            <Nav.Link as={Link} to="/addbook">
               <FaPenToSquare></FaPenToSquare> Add Book
              </Nav.Link>
              <Nav.Link as={Link} to="/cart">
                <FaShoppingCart /> Cart
                {cartItems.length != 0 && (
                  <Badge pill bg="info">
                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                  </Badge>
                )}
              </Nav.Link>
               <Nav.Link as={Link} to="/login">
                <FaUser /> Login
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
