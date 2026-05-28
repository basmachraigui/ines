import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./Navbarr.css";
import { useSelector } from "react-redux";

function Navbarr() {
  const user = useSelector((state) => state.user.user);

  return (
    <Navbar expand="lg" className="navbarr-custom" sticky="top">
      <Container fluid className="px-4">

      
        <Navbar.Brand as={Link} to="/">
          <img src="./logo1.png" alt="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>

            
            <Nav.Link as={Link} to="/">
              Accueil
            </Nav.Link>

            
            <Nav.Link as={Link} to="/Nosproduit">
              Nos Produits
            </Nav.Link>

          
            {!user ? (
              <Nav.Link as={Link} to="/login">
                Se Connecter
              </Nav.Link>
            ) : (
              <>
                <Nav.Link as={Link} to="/profil">
                  Profil
                </Nav.Link>
                <Nav.Link as={Link} to="/panier">
                  Panier
                </Nav.Link>
              </>
            )}

            
            {user?.category === "admin" && (
              <Nav.Link as={Link} to="/dashboard">
                Dashboard
              </Nav.Link>
            )}

          </Nav>

          
          {user && (
            <div className="imgprofile">
              <h5>Hello, {user?.name}</h5>
              <img
                src="https://static.vecteezy.com/system/resources/previews/004/743/876/large_2x/trendy-avatar-concepts-vector.jpg"
                alt="avatar"
              />
            </div>
          )}

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarr;