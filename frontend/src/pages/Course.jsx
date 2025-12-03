import React from 'react'
import MyNavbar from '../Component/Navbar'
import ae from '../images/ae.jpg'
import aero from '../images/aero.jpg'
import aids from '../images/aids.jpg'
import bio from '../images/bio.jpg'
import ce from '../images/ce.jpg'
import che from '../images/che.jpg'
import cse from '../images/cse.jpg'
import ece from '../images/ece.jpg'
import ee from '../images/ee.jpg'
import env from '../images/env.jpg'
import ie from '../images/ie.jpg'
import indus from '../images/indus.jpg'
import it from '../images/it.jpg'
import me from '../images/me.jpg'
import metal from '../images/metal.jpg'
import ocean from '../images/ocean.jpg'
import pe from '../images/pe.jpg'
import robo from '../images/robo.jpg'
import { FaTwitter, FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Course() {
    return (
        <div>
            < MyNavbar />
            <div className="card-container">
                <div className="card" style={{ width: "18rem" }}>
                    <img src={me} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Mechanical Engineering (ME)</h5>
                        <p className="card-text">
                            Focuses on machines, design, manufacturing, and thermal systems.
                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={ce} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Civil Engineering (CE)</h5>
                        <p className="card-text">
                            Deals with construction of buildings, bridges, roads, and infrastructure. Civil Engineering (CE) and work hard                       </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={ee} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Electrical Engineering (EE)</h5>
                        <p className="card-text">
                            Studies power systems, electrical machines, and circuit design.Electrical Engineering (EE) we work with current                    </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={ece} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Electronics & Communication Engineering (ECE)</h5>
                        <p className="card-text">
                            Covers communication systems, VLSI, and signal processing.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card" style={{ width: "18rem" }}>
                    <img src={cse} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Computer Science Engineering (CSE)</h5>
                        <p className="card-text">
                            Involves programming, AI, and software system development.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={che} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Chemical Engineering (ChE)</h5>
                        <p className="card-text">
                            Works on chemical processes, refining, and material synthesis.Chemical Engineering                    </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={it} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Information Technology (IT)</h5>
                        <p className="card-text">
                            Specializes in databases, cybersecurity, and network management.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={ae} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Automobile Engineering</h5>
                        <p className="card-text">
                            Focuses on vehicle design, manufacturing, and performance.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card" style={{ width: "18rem" }}>
                    <img src={ie} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Instrumentation Engineering</h5>
                        <p className="card-text">
                            Deals with sensors, control systems, and automation tools.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={aero} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Aerospace Engineering</h5>
                        <p className="card-text">
                            Studies aircraft, spacecraft, and propulsion technologies.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={metal} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Metallurgical Engineering</h5>
                        <p className="card-text">
                            Works on metals, alloys, and material strength improvement.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={pe} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Production Engineering</h5>
                        <p className="card-text">
                            Improves manufacturing processes and industrial efficiency.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card" style={{ width: "18rem" }}>
                    <img src={indus} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Industrial Engineering</h5>
                        <p className="card-text">
                            Optimizes systems, logistics, and workflow operations                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={aids} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">AI & Data Science</h5>
                        <p className="card-text">
                            Applies machine learning and analytics to solve problems.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={robo} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Robotics & Automation</h5>
                        <p className="card-text">
                            Designs intelligent robots and automated systems.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={bio} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Biomedical Engineering</h5>
                        <p className="card-text">
                            Develops medical devices and healthcare technologies.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card" style={{ width: "18rem" }}>
                    <img src={env} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Environmental Engineering</h5>
                        <p className="card-text">
                            Creates solutions for pollution control and sustainability.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={me} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Marine Engineering</h5>
                        <p className="card-text">
                            Focuses on ships, submarines, and offshore engineering.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={metal} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Mechatronics Engineering</h5>
                        <p className="card-text">
                            Integrates mechanical, electrical, and computer.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>

                <div className="card" style={{ width: "18rem" }}>
                    <img src={pe} className="card-img-top" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">Petroleum Engineering</h5>
                        <p className="card-text">
                            Explores and extracts oil, gas, and natural resources.                        </p>
                        <a href="#" className="btn btn-primary">JOIN</a>
                    </div>
                </div>
            </div>

       <div className="last">
               <p>Thank you for visiting our website! We’re delighted you took the time to explore our pages and learn more about what we do. Your support encourages us to keep improving and adding fresh content. We look forward to welcoming you back soon for more updates and exciting information!</p>
             </div>
            <div className="footer">
              <footer className="site-footer">
             <div className="footer-wrap">
               <div className="footer-col">
                 <h4>Contact</h4>
                 <p><FaPhoneAlt /> +91 98765 43210</p>
                 <p><FaEnvelope /> info@yourcollege.edu</p>
               </div>
       
               <div className="footer-col">
                 <h4>Location</h4>
                 <p><FaMapMarkerAlt /> 123, College Road, Anna Nagar,<br />Chennai, Tamil Nadu 600040</p>
               </div>
       
               <div className="footer-col">
                 <h4>Follow Us</h4>
                 <div className="socials">
                   <a href="" aria-label="Twitter" target="_blank" rel="noreferrer"><FaTwitter /></a>
                   <a href="" aria-label="WhatsApp" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
                   <a href="" aria-label="Instagram" target="_blank" rel="noreferrer"><FaInstagram /></a>
                 </div>
               </div>
             </div>
       
             <div className="footer-bottom">
               <p>© {new Date().getFullYear()} Your College. All rights reserved.</p>
             </div>
           </footer>
            </div>
        </div>
    )
}

export default Course
