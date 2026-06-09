import { Badge, Button, Card } from 'react-bootstrap'
import { FaCheck, FaCartPlus } from 'react-icons/fa'

function ProductCard({ product, inCart, onAddToCart }) {
  return (
    <Card className="h-100 shadow-sm product-card">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{product.category}</Card.Subtitle>
        <Card.Text className="flex-grow-1">{product.description}</Card.Text>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <span className="h5 mb-0">${product.price}</span>
          </div>
          <Badge bg={product.inStock ? 'success' : 'secondary'}>
            {product.inStock ? 'In stock' : 'Sold out'}
          </Badge>
        </div>
        <Button
          variant={inCart ? 'secondary' : 'success'}
          disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
          className="d-flex align-items-center gap-2"
        >
          {inCart ? <><FaCheck /> Added</> : <><FaCartPlus /> Add to cart</>}
        </Button>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
