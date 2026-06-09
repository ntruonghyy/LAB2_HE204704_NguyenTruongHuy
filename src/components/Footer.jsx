import { Container, Row, Col } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="site-footer footer-fullscreen">
      <div className="footer-box">
        <Container fluid className="px-4 px-md-5">
          <Row className="justify-content-center">
            <Col xs={12} md={8} lg={6} className="text-center">
              <div className="footer-content">
                <h5 className="mb-2">Student Information</h5>
                <p className="mb-0"><strong>Name:</strong> Nguyen Truong Huy</p>
                <p className="mb-0"><strong>Student ID:</strong> HE204704</p>
                <p className="mb-0"><strong>Class:</strong> SE2004/NJ</p>
                <p className="mb-0"><strong>Email:</strong> nguyentruonghuy@gmail.com</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
