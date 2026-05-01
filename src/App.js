import MyNavbar from './components/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import { FaFacebookF,FaLinkedinIn,FaInstagram,FaGithub } from "react-icons/fa6";
import { Container } from 'react-bootstrap';

function App() {
   return(
   <div className="App">
      <MyNavbar />
      <Hero />
      <Skills />
      <Projects/>

      <Container>
        <div className='footer mb-5'>
            <div className="logo">
              <a href="#home">Portfolio</a>
            </div>
            <div className='soial-media'>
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
          </div>
          </Container>
    </div>
    
   )
}

export default App;
