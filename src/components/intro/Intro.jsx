import React, { useEffect } from "react";
import "./Intro.css";

import profile from "../../assets/man.png";
import Resume from "../../assets/HamzaFCV.pdf";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS CSS

const Intro = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in milliseconds
      once: true, // Whether animation should happen only once
      easing: "ease-in-out", // Easing option
    });
  }, []);

 const handledownload=()=>{
  window.open(Resume, "_blank");
 }
  return (
    <div className="container "id="home">
      <div className="row">
        <div className="col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 intro" data-aos="fade-right">
          <div>Hello!</div>

          <h1>
            I'm Muhammad Hamza Javed,
            <div>PHP/Laravel Backend Developer.</div>
          </h1>

          <p>
            1 year of experience as a PHP Laravel developer, building dynamic web applications across multiple domains. Skilled in backend development, database management, and API integration, with a passion for writing clean, maintainable code and staying updated with industry trends.
          </p>
          <button className="btn btn-light" onClick={handledownload}>Download Resume</button>
        </div>
        <div className="col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6  d-flex justify-content-center align-items-center" data-aos="fade-left">
          <img src={profile} className="women"></img>
        </div>
      </div>
    </div>
  );
};

export default Intro;
