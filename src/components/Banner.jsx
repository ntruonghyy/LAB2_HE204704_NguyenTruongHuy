import { Carousel, Container } from 'react-bootstrap'

const slides = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    title: 'Effortless Street Style',
    description: 'Discover modern looks crafted for comfort, layers, and everyday energy.',
  },
  {
    id: 2,
    image:
      'https://image.slidesdocs.com/responsive-images/background/3d-rendering-of-a-mall-storefront-showcasing-mens-suits-shirts-and-womens-dresses-powerpoint-background_875c576f0a__960_540.jpg',
    title: 'Summer Essentials',
    description: 'Bright hues, lightweight fabrics, and breezy silhouettes for warmer days.',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80',
    title: 'Timeless Day-to-Night',
    description: 'Versatile pieces that move effortlessly from morning coffee to evening plans.',
  },
]

function PromotionalBanner() {
  return (
    <section className="promotional-banner bg-dark py-4">
      <Container>
        <Carousel fade controls indicators interval={5000} className="banner-carousel">
          {slides.map((slide) => (
            <Carousel.Item key={slide.id}>
              <img
                className="d-block w-100 banner-image"
                src={slide.image}
                alt={slide.title}
              />
              <Carousel.Caption className="banner-caption p-4 rounded-4">
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>
  )
}

export default PromotionalBanner
