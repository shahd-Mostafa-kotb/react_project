import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { Container, Row, Col } from "react-bootstrap";

const Skills = () =>{
   const skillsData = [
    { name: "HTML5", percentage: 95 },
    { name: "CSS3", percentage: 90 },
    { name: "Responsive Design", percentage: 90 },
    { name: "React.js", percentage: 85 }, 
    { name: "Odoo 17", percentage: 80 },
    ];

    const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 }
  };
   return (
    <section className="skills-section" id="skills">
      <Container>
        <Row>
          <Col className="text-center mb-5">
            <h2 className="skills-title my-3">Skills</h2>
            <p className="skills-subtitle">You Can See My Skills Here</p>
          </Col>
        </Row>
        
   
        <Carousel 
          responsive={responsive} 
          infinite={true} 
          autoPlay={true}
          autoPlaySpeed={3000}
          className="skills-slider"
        >
          {skillsData.map((skill, index) => (
            <div className="skill-item text-center px-4" key={index}>
              
             
              <div className="progress-container">
                  <div className="progress-bar" style={{background:`conic-gradient(#61045f, #aa076b ${skill.percentage}% ,transparent 0)`}}>
                    <div className='inner-circle'>{skill.percentage}%</div>
                  </div>
              </div>
              
        
              <h5 className="skill-name my-4 me-5">{skill.name}</h5>
            </div>
          ))}
        </Carousel>
      </Container>
    </section>
  );
};
export default Skills