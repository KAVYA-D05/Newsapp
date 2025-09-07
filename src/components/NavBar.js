import React from 'react'
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
const NavBar = ({setCatergories}) => {
  return (
    <div>
       <Navbar bg="light" data-bs-theme="light">
        <Container>
          <Navbar.Brand href="#home">
            <Badge bg='danger'className='p-3'>News App</Badge>
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onclick={()=> setCatergories('general')}>General</Nav.Link>
            <Nav.Link onclick={()=> setCatergories('business')} >Business</Nav.Link>
            <Nav.Link onclick={()=> setCatergories('sports')}>Sports</Nav.Link>
            <Nav.Link onclick={()=> setCatergories('entertainment')}>Entertainment</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  )
}
export default NavBar
