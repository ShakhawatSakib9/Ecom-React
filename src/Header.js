import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import {Link} from 'react-router-dom';
import AddProduct from './AddProduct';

function Header() {
  return (
    <div>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">E-comm</Navbar.Brand>
          <Nav className="me-auto navbar-warapper">
            {
              localStorage.getItem('user-info') ?
              <>
                <Link to="/add">Add Products</Link>
                <Link to="/update">Update Products</Link>
              </>
              :
              <>  
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            }
          </Nav>
          <nav>
            <NavDropdown title="User Name" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Profile</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">Settings</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Logout</NavDropdown.Item>
            </NavDropdown>
          </nav>
        </Container>
      </Navbar>
    </div>
  );
}
export default Header;