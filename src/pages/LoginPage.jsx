import React, { useState } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitlogin = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>

      <div
      style={{
      maxWidth: '400px',       
      margin: '50px ',    
      padding: '30px',         
      borderRadius: '15px',    
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
      backgroundColor: '#ffffff',
    }}
    >
          <Form onSubmit={submitlogin}>
            <Form.Group controlId="email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="enter your email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group controlId="password" className="my-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password" 
                placeholder="enter password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" className="my-3">
              Login
            </Button>
          </Form>
        </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
