import React from 'react';
import { useSelector } from 'react-redux';
import { Container, Row, Col, Card, CardBody, CardTitle, CardText } from 'reactstrap';

const Profile = () => {
  // Retrieve user data from Redux store (matching Activity 5, Step 54)
  const user = useSelector((state) => state.users.user);

  if (!user || Object.keys(user).length === 0) {
    return <div className="text-center mt-5">Please log in to view your profile.</div>;
  }

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md="6">
          <Card>
            <CardBody>
              <CardTitle tag="h3" className="text-center mb-4">My Profile</CardTitle>
                            {/* Generic Unisex Avatar Image */}
              <div className="mb-4">
                <img 
                  src="https://raw.githubusercontent.com/twbs/icons/main/icons/person-circle.svg" 
                  alt="Profile Avatar" 
                  className="rounded-circle border border-secondary" 
                  style={{ 
                    width: '140px',
                    height: '140px',
                    display: 'block',
                    margin: '0 auto',
                    objectFit: 'cover',
                    backgroundColor: '#f8f9fa' 
                  }} 
                />
              </div>
              <CardText tag="div" className="mb-2">
                <strong>Name:</strong> {user.name}
              </CardText>
              <CardText tag="div" className="mb-2">
                <strong>Email:</strong> {user.email}
              </CardText>
              <CardText tag="div">
                <strong>Member since:</strong> {new Date(user.createdAt).toLocaleDateString()}
              </CardText>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;