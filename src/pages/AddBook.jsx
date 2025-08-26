import React, { useState } from "react";
import { Container, Form, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

function AddBook() {
  const [name, setBookName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setGenre] = useState("");
  const [brand, setAuthor] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const navigate = useNavigate();
  const submitInfo = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/products", {
      method: "POST",
      "Content-Type": "application/json",
      body: JSON.stringify({
        name,
        description,
        price,
        category,
        brand,
        image,
      }),
    })
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        navigate("/");
      })
      .catch((err) => console.log(err.message));
  };
  return (
    <Container>
      <Row className="justify-content-md-center">
        <Col xs={12} md={6}>

        <div
        style={{
        maxWidth: '400px',
        margin: '50px auto',     
        padding: '30px',        
        borderRadius: '15px',  
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)', 
        backgroundColor: '#ffffff', 
      }}
      >
          <Form onSubmit={submitInfo}>
            <Form.Group controlId="name">
              <Form.Label>Book Name</Form.Label>
              <Form.Control
                type="text" onChange={(e) => setBookName(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="description">
              <Form.Label>About the Book</Form.Label>
              <Form.Control
                as="textarea"
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="price">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                onChange={(e) => setPrice(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="brand">
              <Form.Label>Author</Form.Label>
              <Form.Control
                type="text"
                onChange={(e) => setAuthor(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="category">
              <Form.Label>Genre</Form.Label>
              <Form.Control
                type="text"
                onChange={(e) => setGenre(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="image">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="text"
                onChange={(e) => setImage(e.target.value)}
              />
            </Form.Group>
            <Button className="my-3" type="submit">
              Add
            </Button>
          </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default AddBook;
