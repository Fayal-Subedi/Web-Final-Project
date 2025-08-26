import { Card } from "react-bootstrap";
import Rating from "./Rating";
import { Link } from "react-router";

function Product({ product }) {
  return (
    <>
      <Card className="p-2 my-3" style={{backgroundColor: '#f4f1f7ff', border: '1px solid #f0d1d1ff'}}>
        <Card.Img src={product.image} variant="top"
        style={{ height: "200px", width: "100%", objectFit: "contain" , backgroundColor: "#f8f8f8" }}
        />
        <Card.Body>
          <Card.Title className="product-title">
            <Link style={{textDecoration: 'none'}} to={`/product/${product.id}`}>
              <strong style={{color: '#C4A9E8'}}>{product.name}</strong>
            </Link>
            <br></br>
            <span style={{fontSize: '15px', color: 'gray'}}>
            {product.genre}
            </span>
          </Card.Title>

          <Card.Text as="div">
            <Rating value={product.rating} />
          </Card.Text>
          <Card.Text as="h3" style={{color: '#9156deff', fontSize:'20px'}}>${product.price}</Card.Text>
        </Card.Body>
      </Card>
    </>
  );
}
export default Product;
