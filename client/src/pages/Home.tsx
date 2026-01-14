import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import Navigation from '@/components/Navigation';
import SchedulingForm from '@/components/SchedulingForm';

export default function Home() {
  return (
    <div className="min-vh-100 bg-light">
      <Navigation />
      
      <Container>
        {/* Hero Section */}
        <Row className="align-items-center py-5 mb-5">
          <Col lg={6}>
            <h1 className="display-4 fw-bold mb-3">Simple Scheduling for Busy Professionals</h1>
            <p className="lead mb-4 text-secondary">
              Book calls with clients effortlessly. Manage your time better and focus on what matters most—your business.
            </p>
            <div className="d-flex gap-3">
              <Button variant="primary" size="lg" href="#schedule">Get Started</Button>
              <Button variant="outline-secondary" size="lg">Learn More</Button>
            </div>
          </Col>
          <Col lg={6} className="text-center mt-4 mt-lg-0">
            <Image 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              fluid 
              rounded 
              className="shadow-lg"
              alt="Scheduling illustration"
            />
          </Col>
        </Row>

        {/* Features Section */}
        <Row className="py-5 mb-5" id="features">
          <Col className="text-center mb-5">
            <h2 className="fw-bold">Why Choose CallScheduler?</h2>
            <p className="text-muted">Everything you need to manage your appointments.</p>
          </Col>
        </Row>
        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
              <div className="display-6 text-primary mb-3">
                <i className="bi bi-calendar-check"></i>
              </div>
              <h4>Easy Booking</h4>
              <p className="text-muted">Clients can book slots in seconds with our intuitive interface.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
              <div className="display-6 text-primary mb-3">
                <i className="bi bi-clock-history"></i>
              </div>
              <h4>Time Zone Sync</h4>
              <p className="text-muted">Automatic time zone detection ensures no missed connections.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
              <div className="display-6 text-primary mb-3">
                <i className="bi bi-shield-check"></i>
              </div>
              <h4>Secure & Private</h4>
              <p className="text-muted">Your data and your clients' information are always protected.</p>
            </div>
          </Col>
        </Row>

        {/* Scheduling Section */}
        <Row className="py-5 justify-content-center" id="schedule">
          <Col lg={8}>
            <div className="text-center mb-4">
              <h2 className="fw-bold">Book Your Call</h2>
              <p className="text-muted">Select a time that works for you.</p>
            </div>
            <SchedulingForm />
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-5">
        <Container className="text-center">
          <p className="mb-0">&copy; 2024 CallScheduler. All rights reserved.</p>
        </Container>
      </footer>
    </div>
  );
}
