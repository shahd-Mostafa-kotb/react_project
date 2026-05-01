import { useState } from 'react';
import { Container } from 'react-bootstrap';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Lottie from "lottie-react";
import tab2 from "../assets/tab2.json";
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';

const Projects = () =>{
    const [key, setKey] = useState('');
    return(
        <section id="projects" className="projects-section">
           <h1 className="py-3 fs-1">My Projects</h1>
           <p style={{textTransform: "capitalize",color:"gray"}}>my name is shahd, i live in cairo, this my some of my projects.</p>
          
           
                <Tabs
                id="controlled-tab"
                activeKey={key}
                onSelect={(k) => setKey(k)}
                className="mb-3 tabs">
  
             <Tab eventKey="1st Section" title="1st Section" tabClassName='tab'>
            <div className='row my-5 tab-content d-flex justify-content-evenly'>

              <div className='col-sm-4 my-work my-work-1'>
                <div className='overlay'>
                  <h2>Project 1</h2>
                  <p>simple design with css and html</p>
                </div>
              </div>

              <div className='col-sm-4  my-work my-work-2'>
                 <div className='overlay'>
                  <h2>techno design</h2>
                  <p>online store html, css3 style and js</p>
                </div>
              </div>

              <div className='col-sm-4  my-work my-work-3'>
                 <div className='overlay'>
                  <h2>resturant page</h2>
                  <p>simple design with css and html</p>
                </div>
              </div>
            </div>
            
             <div className='row my-3 tab-content  d-flex justify-content-evenly'>

              <div className='col-sm-4 my-work my-work-4'>
                <div className='overlay'>
                  <h2>Project 3</h2>
                  <p>using bootstrap</p>
                </div>
              </div>

              <div className='col-sm-4 my-work my-work-5'>
                <div className='overlay'>
                  <h2>Project 3</h2>
                  <p>using bootstrap</p>
                </div>
              </div>

              <div className='col-sm-4 my-work my-work-6'>
                <div className='overlay'>
                  <h2>task 3</h2>
                  <p>cosmetics page html and css3 style</p>
                </div>
              </div>
            </div>
            </Tab>
           {/* ///////////////////////////////////////////////////////////////// */}
           {/* tab 2 */}
            <Tab eventKey="2nt Section" title="2nd Section" tabClassName='tab'>
           <div className='tab2'>
              <div className="project-img">
                         <Lottie 
                           animationData={tab2} 
                           loop={true}  
                           style={{ width: "400px" ,position:"absolute",left:"auto"}} 
                           />
                       </div>

             
                <div className='form'>
                     <h2 className='Git_In_Touch'>Git In Touch</h2>
                  <Form className='text-white fw-b'>
                    <Row className='mb-3'>
                       <Col>
                          <Form.Control placeholder="First name" className='input py-4'/>
                        </Col>
                        <Col>
                           <Form.Control placeholder="Last name" className='input py-4'/>
                        </Col>
                    </Row>

                     <Row className="mb-3">
                       <Col>
                          <Form.Control placeholder="Email" className='input py-4'/>
                        </Col>
                        <Col>
                           <Form.Control placeholder="Phone No." className='input py-4'/>
                        </Col>
                    </Row>

                    <Row>
                       <Col>
                          <Form.Control placeholder="Message" className='input messg px-3'/>
                        </Col>
                    </Row>

                      <Button variant="light" type="submit" className='btn_send'>Send</Button>
                  </Form>
                </div>

                 
         <div className='My_email'>
          <div className='content'>
            <h2>see my projects at once & leave here your e-mail address</h2>
          </div>
          <div>
            <Form.Control placeholder="Email Address" className='py-4 text-input shadow-none'/>
            <Button  type="submit" className='btn_submit'>Submit</Button>
          </div>
        </div>
           </div>
            </Tab>
            
             {/* ///////////////////////////////////////////////////////////////// */}
           {/* tab 3 */}
            <Tab eventKey="3rd Section" title="3rd Section" tabClassName='tab'>
                   {/* <div className='tab2'>
              <div className="project-img">
                         <Lottie 
                           animationData={tab2} 
                           loop={true}  
                           style={{ width: "400px" ,position:"absolute",left:"auto"}} 
                           />
                       </div>

             
                <div className='form'>
                     <h2 className='Git_In_Touch'>Git In Touch</h2>
                  <Form className='text-white fw-b'>
                    <Row className='mb-3'>
                       <Col>
                          <Form.Control placeholder="First name" className='input py-4'/>
                        </Col>
                        <Col>
                           <Form.Control placeholder="Last name" className='input py-4'/>
                        </Col>
                    </Row>

                     <Row className="mb-3">
                       <Col>
                          <Form.Control placeholder="Email" className='input py-4'/>
                        </Col>
                        <Col>
                           <Form.Control placeholder="Phone No." className='input py-4'/>
                        </Col>
                    </Row>

                    <Row>
                       <Col>
                          <Form.Control placeholder="Message" className='input messg px-3'/>
                        </Col>
                    </Row>

                      <Button variant="light" type="submit" className='btn_send'>Send</Button>
                  </Form>
                </div>

                 
         <div className='My_email'>
          <div className='content'>
            <h2>see my projects at once & leave here your e-mail address</h2>
          </div>
          <div>
            <Form.Control placeholder="Email Address" className='py-4 text-input shadow-none'/>
            <Button  type="submit" className='btn_submit'>Submit</Button>
          </div>
        </div>
           </div> */}
            </Tab>
          </Tabs>

        
        </section>
        
    )
}
export default Projects