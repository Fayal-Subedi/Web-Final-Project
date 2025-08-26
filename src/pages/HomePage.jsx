import { Container, Row, Col } from "react-bootstrap";
import Product from "../components/Product";
import { useEffect, useState } from "react";

function HomePage() {
  const [products, setProducts] = useState([]); 
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((resp) => resp.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err.message));
  }, []);
  return (
    <Container>
      <div
  style={{
    backgroundColor: '#f7f6f9ff',
    padding: '20px',
    textAlign: 'center',
    borderRadius: '10px',
    marginBottom: '20px',
    marginTop: '10px',
    display: 'flex'
  }}
>
    
  <div>
    <img src="/images/onerow.jpg" style={{ height: "150px" }} />
  </div>
    <div style={{ marginLeft: '230px', marginTop: '30px' }}>
    <h1 style={{ color: "#9685d4ff" }}>WELCOME!</h1>
    <p style={{ color: "#c7a9deff" }}>Discover your next favorite read with us!</p>
  </div>

  <div>
    <img src="/images/onerow.jpg" style={{ height: "150px", marginLeft: '250px' }} />
  </div>
  {/* <h1 style={{color: '#392388ff'}}>WELCOME! </h1>
  <p style={{color: '#d37979ff'}}>   Discover your next favorite read with us!</p> */}

</div>
      <h1 style={{ color: '#C4A9E8' }}>New Released books</h1>

      <Row>
        {products.map((product) => (
          <Col key={product.name} sm={12} md={6} lg={4} xl={3}>
            <Product product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default HomePage;