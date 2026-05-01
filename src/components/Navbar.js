import React from "react"
import { FaFacebookF,FaLinkedinIn,FaInstagram,FaGithub } from "react-icons/fa6";
import { Navbar,Container,Nav } from "react-bootstrap"
const MyNavbar = ()=>{
  return(
     <Navbar bg="dark" variant="dark" className="Navbar">
      <Container>
    <div><Navbar.Brand href="#home" className="logo">Portfolio</Navbar.Brand></div>

        <div className="d-flex justify-content-evenly align-items-center w-50">
        <Nav className="nav">
          <Nav.Link href="#home" className="header-links">Home</Nav.Link>
          <Nav.Link href="#skills" className="header-links">Skills</Nav.Link>
          <Nav.Link href="#projects" className="header-links">Projects</Nav.Link>
        </Nav>

        <div className="soial-media">
          <a href="https://linkedin.com" target="blank">
            <FaLinkedinIn />
          </a>
          <a href="https://facebook.com" target="blank">
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="blank">
            <FaInstagram />
          </a>
          <a href="https://github.com" target="blank">
            <FaGithub />
          </a>
        </div>

      <button className="btn1_connect fw-bold">Let's Connect</button>
        </div>

      </Container>
    </Navbar>
    
  )
}
export default MyNavbar
