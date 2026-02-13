import React from 'react';
import { Navbar as BSNavbar, Container, Nav } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiLogOut, FiPackage } from 'react-icons/fi';
import authService from '../../services/authService';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      authService.logout();
      navigate('/login');
    }
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container fluid>
        <BSNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FiPackage className="me-2" size={24} />
          <span className="fw-bold">Lab Asset Manager</span>
        </BSNavbar.Brand>
        
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className={isActive('/')}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/dashboard" className={isActive('/dashboard')}>
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/inventory" className={isActive('/inventory')}>
              Inventory
            </Nav.Link>
            <Nav.Link as={Link} to="/stock-received" className={isActive('/stock-received')}>
              Enter Stock Received
            </Nav.Link>
            <Nav.Link as={Link} to="/issue-item" className={isActive('/issue-item')}>
              Issue Item
            </Nav.Link>
            <Nav.Link as={Link} to="/analytics" className={isActive('/analytics')}>
              Analytics
            </Nav.Link>
            
            {user && (
              <Nav.Link onClick={handleLogout} className="text-danger">
                <FiLogOut className="me-1" />
                Logout
              </Nav.Link>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
