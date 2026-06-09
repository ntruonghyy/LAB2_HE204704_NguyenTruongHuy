import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import {
	Button,
	Col,
	Container,
	Form,
	Row,
	Stack,
} from 'react-bootstrap'
import AppNavbar from './components/Header'
import ProductList from './components/ProductList'
import PromotionalBanner from './components/Banner'
import Footer from './components/Footer'
import './App.css'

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
			'https://images.unsplash.com/photo-1520975698510-3610f3e90001?auto=format&fit=crop&w=600&q=80',
		inStock: true,
	},
]

const categories = ['All', "Women's", "Men's", 'Active']

function App() {
	const [cartItems, setCartItems] = useState([])
	const [selectedCategory, setSelectedCategory] = useState('All')
	const [query, setQuery] = useState('')

	const handleAddToCart = (product) => {
		setCartItems((prev) => {
			if (prev.find((p) => p.id === product.id)) return prev
			return [...prev, product]
		})
		// simple feedback
		window.alert(`${product.name} added to cart!`)
	}

	const filteredProducts = products.filter((product) => {
		const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
		const matchesQuery =
			product.name.toLowerCase().includes(query.toLowerCase()) ||
			product.description.toLowerCase().includes(query.toLowerCase())
		return matchesCategory && matchesQuery
	})

	return (
		<>
			<AppNavbar cartCount={cartItems.length} />

			<PromotionalBanner />

			<Container className="py-5">
				<Row className="align-items-center mb-5">
					<Col lg={6}>
						<div className="store-hero px-3 py-4 rounded-4">
							<p className="text-uppercase text-secondary mb-2">New season</p>
							<h1 className="display-5 fw-bold">Shop curated looks for every day.</h1>
							<p className="lead text-muted">
								Explore new arrivals, timeless essentials, and versatile pieces for work,
								weekends, and active days.
							</p>
							<Stack direction="horizontal" gap={3} className="flex-wrap">
								<Button variant="primary">Shop women's</Button>
								<Button variant="outline-secondary">Shop men's</Button>
							</Stack>
						</div>
					</Col>
					<Col lg={6} className="mt-4 mt-lg-0">
						<div className="hero-featured p-4 rounded-4">
							<h3 className="mb-3">Featured style</h3>
							<p className="text-muted mb-4">
								Discover pieces with premium feel, easy layering, and everyday comfort.
							</p>
							<div className="d-flex gap-3 flex-wrap">
								<span className="badge bg-secondary">Sustainable fabric</span>
								<span className="badge bg-secondary">Limited run</span>
								<span className="badge bg-secondary">Free shipping</span>
							</div>
						</div>
					</Col>
				</Row>

				<Row className="align-items-center mb-4">
					<Col xs={12} md={7} className="mb-3 mb-md-0">
						<Stack direction="horizontal" gap={2} className="flex-wrap">
							{categories.map((category) => (
								<Button
									key={category}
									variant={selectedCategory === category ? 'dark' : 'outline-dark'}
									onClick={() => setSelectedCategory(category)}
									className="category-button"
								>
									{category}
								</Button>
							))}
						</Stack>
					</Col>
					<Col xs={12} md={5}>
						<Form>
							<Form.Control
								type="search"
								placeholder="Search styles"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
							/>
						</Form>
					</Col>
				</Row>

				<ProductList products={filteredProducts} cartItems={cartItems} onAddToCart={handleAddToCart} />
				{filteredProducts.length === 0 && (
					<div className="p-4 text-center border rounded-4 mt-4">
						<h5>No items found</h5>
						<p className="text-muted">Try another category or update your search.</p>
					</div>
				)}
			</Container>

			<Footer />
		</>
	)
}

export default App

