import React, { useRef } from "react";
import "./contact.css";
import walmart from "../../assets/walmart.png";
import adobe from "../../assets/adobe.png";
import microsoft from "../../assets/microsoft.png";
import facebook from "../../assets/facebook.png";
import fb from "../../assets/fb.png";
import twitter from "../../assets/twitter.png";
import yt from "../../assets/yt.png";
import insta from "../../assets/insta.jpg";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_o4txsmd", "template_row7gsh", form.current, {
        publicKey: "KesbBLAzTy-jzO7FP",
      })
      .then(
        () => {
          alert("Message sent successfully! I'll get back to you soon.");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message. Please try again or contact me directly.");
          console.log("FAILED...", error.text);
        }
      );
  };
  return (
    <div className="container ">
      <div className="row">
        <h1 className="heading" id="clients">
          Experience
        </h1>
        <p className="client-desc text-center">
          Professional experience as PHP/Laravel Backend Developer working with diverse companies:
        </p>
        <div className="experience-timeline">
          <div className="experience-item" data-aos="fade-up">
            <h5>CodeBeter</h5>
            <p className="position">PHP - Laravel Developer</p>
            <p className="duration">09/2025 - Present</p>
            <p className="description">Focusing on scalable web applications, backend development, MySQL database management, and team collaboration to deliver secure, efficient solutions.</p>
          </div>
          <div className="experience-item" data-aos="fade-up">
            <h5>CraveTeck</h5>
            <p className="position">PHP - Laravel Developer</p>
            <p className="duration">12/2024 - 08/2025</p>
            <p className="description">Managed databases and enhanced performance and security through team collaboration.</p>
          </div>
          <div className="experience-item" data-aos="fade-up">
            <h5>Shopify Apps Development Internship</h5>
            <p className="position">Shopify Developer (Laravel & React)</p>
            <p className="duration">4/2024 - 9/2024 (5 Months)</p>
            <p className="description">Developed custom Shopify applications using Laravel for backend and React for frontend. Integrated Shopify APIs, created custom themes, and built scalable e-commerce solutions for various clients.</p>
          </div>
          <div className="experience-item" data-aos="fade-up">
            <h5>CraveTeck</h5>
            <p className="position">Web Designer</p>
            <p className="duration">2023 - 12/2024</p>
            <p className="description">Designed responsive and user-friendly websites using Bootstrap, JavaScript, and jQuery. Created modern layouts with interactive and dynamic front-end features.</p>
          </div>
        </div>
        <h1 className="heading mt-5" id="contact" data-aos="fade-up">
          Contact Me
        </h1>
        <p className="contact-desc" data-aos="fade-up">
          Please fill out the form below to discuss any work opportunities, or contact me directly at the information provided.
        </p>
        <div className="contact-section" data-aos="fade-up">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="contact-form-container">
                <h3 className="form-title">Send Me a Message</h3>
                <form ref={form} onSubmit={sendEmail}>
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Your Name *"
                        className="form-control"
                        name="from_name"
                        required
                      />
                      <label className="form-label">Full Name</label>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="email"
                        placeholder="Your Email *"
                        className="form-control"
                        name="from_email"
                        required
                      />
                      <label className="form-label">Email Address</label>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Subject"
                        className="form-control"
                        name="subject"
                      />
                      <label className="form-label">Subject (Optional)</label>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <textarea
                        rows={5}
                        placeholder="Your Message *"
                        className="form-control"
                        name="message"
                        required
                      ></textarea>
                      <label className="form-label">Your Message</label>
                    </div>
                  </div>
                  <button className="btn btn-primary submit-btn" type="submit">
                    <span>Send Message</span>
                    <i className="send-icon">→</i>
                  </button>
                </form>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="contact-info-container">
                <h3 className="info-title">Get In Touch</h3>
                {/* <p className="info-description">
                  Feel free to reach out to me for any project collaboration, job opportunities, or just to say hello!
                </p> */}
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-icon">📱</div>
                    <div className="contact-text">
                      <h4>Phone</h4>
                      <a href="tel:+923071686562" onClick={() => alert('You can call me at: 0307 1686562')}>0307 1686562</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">✉️</div>
                    <div className="contact-text">
                      <h4>Email</h4>
                      <a href="mailto:hamzatecksols@gmail.com" onClick={() => alert('Email me at: hamzatecksols@gmail.com')}>hamzatecksols@gmail.com</a>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">📍</div>
                    <div className="contact-text">
                      <h4>Location</h4>
                      <p>Lahore, Pakistan</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">💼</div>
                    <div className="contact-text">
                      <h4>LinkedIn</h4>
                      <a href="https://www.linkedin.com/in/hamza-javed-dev/" target="_blank">linkedin.com/in/hamza-javed-dev</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
