import { Row, Col } from 'react-bootstrap'
import ProductCard from './ProductCard'

const products = [
  {
    id: 1,
    name: 'Coastal Knit Sweater',
    category: "Women's",
    price: 64,
    description: 'Soft knit sweater with relaxed fit and beach-ready color.',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
    inStock: true,
  },
  {
    id: 2,
    name: 'Metro Street Jacket',
    category: "Men's",
    price: 98,
    description: 'Smart-casual jacket built for both city walks and weekend plans.',
    image:
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=600&q=80',
    inStock: true,
  },
  {
    id: 3,
    name: 'Everyday Denim Tee',
    category: 'Active',
    price: 28,
    description: 'Breathable knit tee designed for comfort during any workout.',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    inStock: false,
  },
  {
    id: 4,
    name: 'Modern Tailored Chinos',
    category: "Men's",
    price: 72,
    description: 'Crisp chinos with stretch for a polished yet easy look.',
    image:
      'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80',
    inStock: true,
  },
  {
    id: 5,
    name: 'Linen Summer Dress',
    category: "Women's",
    price: 82,
    description: 'Light linen dress with soft silhouette and easy layering.',
    image:
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80',
    inStock: true,
  },
  {
    id: 6,
    name: 'Runner Performance Shorts',
    category: 'Active',
    price: 34,
    description: 'Minimal design shorts with fast-dry fabric and breathable mesh.',
    image:
      'https://underarmour.com.vn/cdn/shop/files/1382640-001-1.jpg?v=1780857300&width=640',
    inStock: true,
  },
]

function ProductList() {
  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {products.map((product) => (
        <Col key={product.id}>
          <ProductCard product={product} inCart={false} onAddToCart={() => {}} />
        </Col>
      ))}
    </Row>
  )
}

export default ProductList
