import React, { useEffect } from "react";
import "./skills.css";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS
import skill1 from "../../assets/ui-ux.png";
import skill2 from "../../assets/websitedesign.jpeg";
import skill3 from "../../assets/appdesign.png";
const Skills = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in milliseconds
      once: true, // Whether animation should happen only once
      easing: "ease-in-out", // Easing option
    });
  }, []);


  return (
    <div className="container" id="about">
      <div className="row">
        <div className="col-12 " data-aos="fade-up">
          <h1 className="heading">About Me & Skills</h1>
          <p className="summary text-center">
            PHP/Laravel Backend Developer with 1 year of experience building dynamic web applications across multiple domains. Skilled in backend development, database management, and API integration, with a passion for writing clean, maintainable code.
          </p>
          <div className="skills-container">
            <div className="skill-card" data-aos="fade-up">
              <div className="skill-icon">
                <i className="backend-icon">⚙️</i>
              </div>
              <div className="skill-content">
                <h3>Backend Development</h3>
                <p>PHP, Laravel, MySQL database management, API integration, scalable web applications</p>
                <div className="skill-tags">
                  <span className="tag">PHP</span>
                  <span className="tag">Laravel</span>
                  <span className="tag">MySQL</span>
                  <span className="tag">API</span>
                </div>
              </div>
            </div>
            <div className="skill-card" data-aos="fade-up" data-aos-delay="100">
              <div className="skill-icon">
                <i className="frontend-icon">🎨</i>
              </div>
              <div className="skill-content">
                <h3>Frontend Technologies</h3>
                <p>HTML5, CSS3, Bootstrap5, JavaScript (ES+), jQuery, React.js</p>
                <div className="skill-tags">
                  <span className="tag">HTML5</span>
                  <span className="tag">CSS3</span>
                  <span className="tag">Bootstrap</span>
                  <span className="tag">React</span>
                </div>
              </div>
            </div>
            <div className="skill-card" data-aos="fade-up" data-aos-delay="200">
              <div className="skill-icon">
                <i className="tools-icon">🛠️</i>
              </div>
              <div className="skill-content">
                <h3>Tools & Version Control</h3>
                <p>GitHub, responsive design, modern web frameworks</p>
                <div className="skill-tags">
                  <span className="tag">GitHub</span>
                  <span className="tag">Responsive</span>
                  <span className="tag">Frameworks</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
