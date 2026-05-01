import React from "react";
import Lottie from "lottie-react";
import programmer from "../assets/programmer.json"
import { Container } from "react-bootstrap";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import Typewriter from "typewriter-effect";

 const Hero = () =>{
    return(

          <div className="hero-section d-flex justify-content-evenly align-items-centers px-5" >
           
            <div className="hero-text">

               <h1 className="My-Portfolio">Welcome to My Portfolio</h1>
                <h2 className="my-name">Hi! I'm Shahd Mostafa Kotb,
                    <Typewriter
                  options={{
                  strings: ['Software Engineer', 'Odoo Developer', 'React Enthusiast'],
                  autoStart: true,
                  loop: true,
               }}
               />
                </h2>
                   <div style={{marginTop:"30px",textTransform:"capitalize"}}>
                   <p style={{fontSize:"22px",fontWeight: "bold",color:"gray"}}>i have 5 monthes of experience in web development</p>
                   <h3 style={{color:"white",cursor:"pointer"}}className="connect">let's connect <IoArrowForwardCircleOutline className="icon_connect fs-2"/></h3>
                </div>
            </div>
               
         <div className="hero-img">
            <Lottie 
              animationData={programmer} 
              loop={true}  
              style={{ width: "400px" ,  top:"30%",left:"70%",position:"absolute"}} 
              />
          </div>      
          
       </div>
       
    )
 }
 export default Hero