import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS
import "./works.css";
import proj1 from "../../assets/prescripto.PNG";
import proj2 from "../../assets/shopper.PNG";
import proj3 from "../../assets/giftos.PNG";
import proj4 from "../../assets/company.PNG";
import proj5 from "../../assets/proj1.png";
import proj6 from "../../assets/proj2.png";
import webDesign1 from "../../assets/Beige Minimalist New Website Launch Instagram Post (1).webp";
import webDesign2 from "../../assets/Beige Minimalist New Website Launch Instagram Post (6) (1).webp";
import webDesign3 from "../../assets/Beige Minimalist New Website Launch Instagram Post (6).webp";
import webDesign4 from "../../assets/Beige Minimalist New Website Launch Instagram Post (7).webp";

const Works = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in milliseconds
      once: true, // Whether animation should happen only once
      easing: "ease-in-out", // Easing option
    });
  }, []);

  return (
    <div className="container text-center my-4">
      <div className="row g-4">
        <h1 className="heading">My Portfolio</h1>
        <p className="text-center portfolio-desc">
          As a PHP/Laravel Backend Developer, I build dynamic web applications and CRM systems. I focus on creating scalable backend solutions, managing databases, and developing secure APIs that help businesses streamline their operations and achieve their goals.
        </p>
        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <div className="project-card">
              <h5>TexiLink CRM</h5>
              <p>Web-based CRM platform for customer data management, sales pipelines, and communication workflows.</p>
              <small><strong>Tech:</strong> Laravel, MySQL, Bootstrap</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <div className="project-card">
              <h5>Hudatravels</h5>
              <p>Travel booking and management web application with trip planning and reservation features.</p>
              <small><strong>Tech:</strong> Laravel, Bootstrap</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <div className="project-card">
              <h5>AllTrust CRM</h5>
              <p>Customer Relationship Management system with scalable backend logic and database design.</p>
              <small><strong>Tech:</strong> Laravel, MySQL</small>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <div className="project-card">
              <h5>POS for Tailor Shop</h5>
              <p>Complete POS system managing customer measurements, orders, and business operations.</p>
              <small><strong>Tech:</strong> Laravel, MySQL</small>
            </div>
          </div>
        </div>
        
        <h2 className="heading mt-5" data-aos="fade-up">Website Design Projects</h2>
        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <a href="https://railoriginal.codebeter.com/" target="_blank" rel="noopener noreferrer" className="project-card-link">
              <div className="project-card">
                <img src={webDesign1} className="project-image" alt="Web Design Project 1" />
                {/* <h5>Xework</h5>
                <small><strong>Tech:</strong> Laravel, Bootstrap, JavaScript</small> */}
              </div>
            </a>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <a href="https://carspector.de/" target="_blank" rel="noopener noreferrer" className="project-card-link">
              <div className="project-card">
                <img src={webDesign2} className="project-image" alt="Web Design Project 2" />
                {/* <h5>Responsive Web Designs</h5>
                <small><strong>Tech:</strong> HTML5, CSS3, Bootstrap5, JavaScript, jQuery</small> */}
              </div>
            </a>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <a href="https://hamza45221.github.io/jobportal/" target="_blank" rel="noopener noreferrer" className="project-card-link">
              <div className="project-card">
                <img src={webDesign3} className="project-image" alt="Web Design Project 3" />
                {/* <h5>Business Portfolios</h5>
                <small><strong>Tech:</strong> Bootstrap, JavaScript, React.js</small> */}
              </div>
            </a>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div data-aos="zoom-in">
            <a href="https://tasckr.craveteck.pk/" target="_blank" rel="noopener noreferrer" className="project-card-link">
              <div className="project-card">
                <img src={webDesign4} className="project-image" alt="Web Design Project 4" />
                {/* <h5>Modern Layout Designs</h5>
                <small><strong>Tech:</strong> HTML5, CSS3, Bootstrap5, JavaScript</small> */}
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Works;
