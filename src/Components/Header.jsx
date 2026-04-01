import React, {useState} from "react";
import {Container,Nav,Navbar} from 'react-bootstrap';
import "../Styles/Header.css";
import { Link } from "react-router-dom";
import Logo from "../assets/logo/logo.png";

function Header() {
  const [nav, setNav] = useState();

  //scroll Navbar
  const changeValueOnScroll = () => {
  const scrollValue =document?.documentElement?.scrollTop;
  scrollValue > 100 ? setNav(true) : setNav(false);
  };

window.addEventListener("scroll" , changeValueOnScroll);

  return (
   <header>
       <Navbar collapseOnSelect expand="lg" className={`${nav === true ? "sticky" : ""}`} >
      <Container>
        <Navbar.Brand href="#home">
          <Link to="/" className="logo">
          <img src={Logo} alt="logo" className="img-fluid"/>      
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to= "/Tasty_Burger/src/Pages/Home/Section1.jsx">HOME</Nav.Link>
            <Nav.Link as={Link} to= "/about">ABOUT</Nav.Link>
            <Nav.Link as={Link} to= "/menu">OUR MENU</Nav.Link>
            <Nav.Link as={Link} to= "/shop">SHOP</Nav.Link>
            <Nav.Link as={Link} to= "/blog">BLOG</Nav.Link>
            <Nav.Link as={Link} to= "/Tasty_Burger/src/Pages/Home/Section7.jsx">CONTACT</Nav.Link>
            <Nav.Link as={Link} to= "/"></Nav.Link>
              <div className="cart">
                <i className="bi bi-bag-fill"></i>
              <em className="roundpoint">2</em>
              </div>
             </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar> 
    </header>
  )
}

export default Header