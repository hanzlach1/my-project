import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Contact = () => {
  return (
    <>
      {/* ===== Navbar ===== */}
      <Navbar />

      {/* ===== Contact Section ===== */}
      <div className="contact-container">
        <div className="contact-left">
          <h2>Get in Touch</h2>
          <p className="contact-intro">
            Have a question, feedback, or a partnership idea?{" "}
            <span>We’d love to hear from you!</span> Whether it’s a project
            inquiry or just a friendly hello — drop us a message, and our team
            will respond within 24 hours.
          </p>

          <div className="contact-details">
            <div className="detail-item">
              <h4>Email</h4>
              <p>info@asquareacademy.com</p>
            </div>
            <div className="detail-item">
              <h4>Phone</h4>
              <p>+92 300 1234567</p>
            </div>
            <div className="detail-item">
              <h4>Address</h4>
              <p>A² Skills Academy, Sahiwal, Punjab, Pakistan</p>
            </div>
          </div>

          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="contact-right">
          <h2>Send Us a Message</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

      {/* ===== Google Map Section ===== */}
      <div className="map-container">
        <iframe
          title="A² Skills Academy Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d857.8991467716199!2d73.1075040141883!3d30.673486407615478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b79f1b0d6d11%3A0x4a2163a6f518bc08!2sA%C2%B2%20Skills%20Academy!5e0!3m2!1sen!2s!4v1761629577731!5m2!1sen!2s"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* ===== Footer ===== */}
      <Footer />
    </>
  );
};

export default Contact;
