import { useState } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Container, ListGroup, Row, Col, Image, Button } from "react-bootstrap";
import { addToCart } from "../slices/cartSlice";

function CartPage() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const increment = (item) => {
    dispatch(addToCart(item));
  };
  const decrement = (item) => {
    if (item.qty>1){
      dispatch(addToCart({...item, qty:item.qty - 1 }));
    } else{
      dispatch(removeFromCart(item.id));
    }
  };
  return (
    <Container>
      <h2 style={{ color: '#C4A9E8' }}>Cart Items</h2>
      <ListGroup variant="flush">
        {cartItems.map((item) => (
          <ListGroup.Item>
            <Row>
              <Col md={1}>
                <Image src={item.image} fluid />
              </Col>
              <Col md={3}>
              <Row><Col>
                <Link to={`/product/${item.id}`} style={{textDecoration:'none', color: '#C4A9E8'}}>
                  <strong >{item.name}</strong>
                </Link>
                </Col></Row>
                <Row><Col>
                <span style={{color: 'gray'}}>
                 {item.genre}
                </span>
                </Col></Row>
                <Row>
                  <span style={{color: 'gray'}}>
                 ${item.price}
                </span>
                </Row>
              </Col>
              <Col>
                <Button variant="primary" size="sm" onClick={()=>decrement(item)}>
                  -
                </Button>
                <span className="mx-2">{item.qty}</span>
                <Button
                  variant="primary" size="sm" onClick={() => {
                      dispatch(addToCart({ ...item, qty: item.qty + 1 }));
                  }}
                >
                  +
                </Button>
              </Col>
            </Row>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
}

export default CartPage;