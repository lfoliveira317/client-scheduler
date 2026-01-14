import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

function SchedulingForm() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app, we would send data to backend here
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <Card className="shadow-sm">
      <Card.Header as="h5" className="bg-primary text-white">Schedule a Call</Card.Header>
      <Card.Body>
        {showSuccess && (
          <Alert variant="success" onClose={() => setShowSuccess(false)} dismissible>
            Your call has been scheduled successfully! We will contact you shortly.
          </Alert>
        )}
        
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter email" required />
            <Form.Text className="text-muted">
              We'll never share your email with anyone else.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formDate">
            <Form.Label>Preferred Date</Form.Label>
            <Form.Control type="date" required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formTime">
            <Form.Label>Preferred Time</Form.Label>
            <Form.Control type="time" required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formTopic">
            <Form.Label>Topic</Form.Label>
            <Form.Select aria-label="Select topic">
              <option>General Inquiry</option>
              <option value="consultation">Consultation</option>
              <option value="support">Support</option>
              <option value="feedback">Feedback</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formNotes">
            <Form.Label>Additional Notes</Form.Label>
            <Form.Control as="textarea" rows={3} placeholder="Any specific details..." />
          </Form.Group>

          <div className="d-grid gap-2">
            <Button variant="primary" type="submit" size="lg">
              Confirm Booking
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default SchedulingForm;
