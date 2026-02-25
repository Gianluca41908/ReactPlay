import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavDropdown } from "react-bootstrap";
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo_reactplay4.png'
import GenresDropdown from './GenresDropdown';
import SearchBar from './SearchBar';
// import SearchBar from './SearchBar';


export default function Header() {
    const { user, logout } = useAuth();

    return (
        <Navbar bg="dark" data-bs-theme="dark" expand="lg" className="bg-dark2 position-fixed fixed-top py-0 nav-shadow">
            <Container>
                {/* <Navbar.Brand as={Link} to="/">ReactPlay</Navbar.Brand> */}
                <Navbar.Brand className='py-0' as={Link} to="/"> <img src={logo} className='w-pers2' alt="logo" /> </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link className='fw-bold fs-5 c-ice' as={Link} to={'/'} href="#home">Home</Nav.Link>
                        {!user && (
                            <>
                                <Nav.Link className='fw-bold fs-5 c-ice' as={Link} to="/register">Registrati</Nav.Link>
                                <Nav.Link className='fw-bold fs-5 c-ice' as={Link} to="/login">Accedi</Nav.Link>
                            </>
                        )}
                        {user && (
                            <NavDropdown className="fw-bold fs-5 c-ice bg-dark2" title={`Ciao ${user.name}`} id="basic-nav-dropdown">
                                <NavDropdown.Item className="c-ice bg-dark2" as={Link} to={'/profile'}>Profilo</NavDropdown.Item>
                                <NavDropdown.Divider />
                                <NavDropdown.Item onClick={logout} className='text-danger fw-bold bg-dark2'>
                                    Logout
                                </NavDropdown.Item>
                            </NavDropdown>
                        )}
                        <GenresDropdown />
                        <SearchBar />
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}