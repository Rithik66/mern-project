import React from 'react'
import MyNavbar from '../Component/Navbar'
import Button from 'react-bootstrap/Button';
import aboutcampus from '../images/aboutcampus.jpg';
import info from '../images/info.webp'
// import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import stu1 from '../images/stu1.jpg'
import stu2 from '../images/stu2.jpg'
import stu3 from '../images/stu3.jpg'

import tall1 from '../images/tall1.jpg'
import tall2 from '../images/tall2.jpg'
import wid1 from '../images/wid1.jpg'
import wid2 from '../images/wid2.jpg'
import imgee from '../images/imgee.jpg'
import imgee2 from '../images/imgee2.jpg'
import { FaTwitter, FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

export default function Home() {


  const navegation =useNavigate()


  return (
    <div>
      <MyNavbar />
      <div className="banner">
        <div className="banner_content">
          <h1 className="fade-in">Welcome to My Site</h1>
          <p className="fade-in delay">Your journey starts here</p>
          <Button variant="dark"  onClick={() =>navegation("/admission")}>Admission</Button>
        </div>
      </div>
      <div className="about_campus">
        <div className="campus_details">
          <h1 className='about_text'>About</h1>
          <h3>
            Established in 1989, Agaram College has been a center of academic excellence and innovation. Our campus combines modern infrastructure with a supportive environment, empowering students to reach their full potential.
          </h3>
          <h2>Vision & Mission</h2>
          <h3>
            At Agaram College, we nurture creativity, critical thinking, and leadership among our students. Our mission is to prepare skilled professionals who are also responsible and socially conscious citizens.
          </h3>
          <h2>Student Life</h2>
          <h3>Life at Agaram College is vibrant and inclusive. Students can participate in clubs, workshops, and events, fostering collaboration, personal growth, and lifelong memories.</h3>
          <h2>Facilities</h2>
          <h3>Our campus offers state-of-the-art laboratories, a well-stocked library, advanced computer facilities, sports arenas, and dedicated spaces for cultural and extracurricular activities. We believe in holistic development, balancing academics with personal growth.</h3>
        </div>
        <div className="campus_img">
          <img src={aboutcampus} alt="" />
        </div>
      </div>
      <div className="placement">
        <div className="placement_text">
          <h2>Placement</h2>
          <h3>
            The Placement Cell of Agaram College has consistently achieved excellent results in ensuring bright career opportunities for its students. For the 2024 graduating batch, over 320 students have secured offers from leading companies, with the highest package reaching ₹18 LPA at Amazon and an average package of ₹6.5 LPA. Top recruiters such as TCS, Infosys, Wipro, Cognizant, Accenture, and Deloitte have shown strong confidence in our talent pool, offering both full-time roles and more than 150 internship opportunities.
          </h3>
          <h3>
            Our students have also brought laurels to the institution through exceptional achievements. Priya Sharma (CSE – 2024) secured a Software Development Engineer role at Amazon with a package of ₹18 LPA and won the Smart India Hackathon 2023. Rahul Verma (ECE – 2024) earned an offer from Texas Instruments at ₹12 LPA and published research on IoT-based embedded systems in IEEE Xplore. Aishwarya Nair (IT – 2024) was selected for the prestigious Google Summer of Code and developed a cloud-based attendance management system for the college. These accomplishments reflect the technical excellence, innovation, and dedication nurtured at our institution.
          </h3>
        </div>
      </div>
      <div className="company">
        <div className="company_text">
          <h3>Placement</h3>
          <h1 className='Recruiters'>Our Recruiters</h1>
        </div>
        <div className="company_img">
          <img src={info} alt="" />
        </div>
      </div>
      <h2 className='wow'>Achievements</h2>
      <div className="achievements">


        <div className="cards-container">
          <Card className="profile-card">
            <Card.Img variant="top" src={stu1} className="card-img" />
            <Card.Body>
              <h2 className="name">Baranee</h2>
              <h3 className="company">Zoho</h3>
              <p className="experience">
                “These two years of experience have given me both learning and satisfaction.”
              </p>
              <h3 className="salary">22 LPA</h3>
            </Card.Body>
          </Card>

          <Card className="profile-card">
            <Card.Img variant="top" src={stu2} className="card-img" />
            <Card.Body>
              <h2 className="name">Shefana</h2>
              <h3 className="company">Microsoft</h3>
              <p className="experience">
                “These two years of experience have given me both learning and satisfaction.”
              </p>
              <h3 className="salary">18 LPA</h3>
            </Card.Body>
          </Card>

          <Card className="profile-card">
            <Card.Img variant="top" src={stu3} className="card-img" />
            <Card.Body>
              <h2 className="name">Zoya</h2>
              <h3 className="company">Google</h3>
              <p className="experience">
                “These two years of experience have given me both learning and satisfaction.”
              </p>
              <h3 className="salary">24 LPA</h3>
            </Card.Body>
          </Card>
        </div>
      </div>
      {/* Our Infrastructure */}
      <h3 className='wow'>Our Infrastructure</h3>
      <div className="Infrastructure">
        <p>
          At our institution, infrastructure is not just about buildings — it’s about creating an ecosystem that inspires learning, collaboration, and innovation. Every facility has been designed to meet global standards and support students, faculty, and researchers in achieving excellence.
        </p>
        <h5 className="title">Academic Facilities</h5>

        <ul className='points'>
          <li><b>Smart Classrooms: </b>Equipped with interactive boards, projectors, and audio-visual systems to make learning dynamic and engaging.
          </li>
          <li><b>Advanced Laboratories:</b> Specialized labs for Electronics, Communication, Computing, Mechanical, and Core Engineering disciplines, featuring industry-grade equipment.
          </li>
          <li><b>Computer Centres:</b> High-performance systems with uninterrupted high-speed internet to support coding, simulations, and research.
          </li>
          <li>
            <b>Knowledge Resource Centre (Library):</b> A comprehensive collection of books, journals, e-resources, and digital learning platforms with dedicated study zones.
          </li>

        </ul>
        <h5 className="title">Research and Innovation Hubs</h5>
        <ul className='points'>
          <li><b>Incubation Centres:</b> Spaces for startups and student innovations to take shape, with mentorship from industry experts. </li>
          <li> <b>R&D Labs: </b>Facilities dedicated to research, prototype development, and collaboration with industries and academic partners.</li>
          <li><b>Innovation Studios: </b>Maker labs with 3D printers, IoT kits, and modern prototyping tools to bring ideas to life. </li>

        </ul>
        <h5 className="title">Campus and Amenities</h5>
        <ul className='points'>
          <li><b>Wi-Fi Enabled Campus:</b> Seamless internet access available across academic blocks, hostels, and open areas. </li>
          <li><b>Sports & Recreation:</b> Outdoor playgrounds, indoor arenas, gymnasiums, and fitness centres to ensure holistic growth. </li>
          <li> <b>Cafeteria & Food Courts:</b> Hygienic, multi-cuisine facilities providing healthy and affordable food options.</li>
          <li> <b>Auditorium & Seminar Halls:</b> Air-conditioned halls with high-quality sound systems for conferences, guest lectures, and cultural events. </li>
          <li> <b>Green Initiatives:</b> Solar power plants, rainwater harvesting, and eco-friendly waste management to promote sustainability.</li>
        </ul>
        <h5 className="title">Safety and Support Services</h5>
        <ul className='points'>
          <li><b> 24/7 Security:</b> CCTV surveillance, access control systems, and well-trained security staff ensuring a safe campus environment.</li>
          <li> <b>Medical Facilities:</b> On-campus health centres and tie-ups with leading hospitals for emergency support. </li>
          <li><b>Transport Services:</b> A fleet of buses providing safe and reliable connectivity to surrounding areas. </li>
        </ul>

      </div>

      <div className="gallery">
        <h2>Campus Gallery</h2>
        <div className="gallery-grid">
          <img src={wid1} alt="Campus Image 1" className="wide" />
          <img src={tall1} alt="Campus Image 2" className="tall" />
          <img src={imgee} alt="Campus Image 3" />
          <img src={wid2} alt="Campus Image 4" className="wide" />
          <img src={imgee2} alt="Campus Image 5" />
         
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
