import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./About.css";

const About = () => {
  return (
    <>
      <Navbar />

      {/* ===== Hero Section ===== */}
      <section className="about-hero">
        <h1>About A Square Skills Academy</h1>
        <p>
          A Square Skills Academy is where innovation meets excellence. ✨
          We specialize in empowering the next generation of tech professionals
          through expert-led programs in Web Development, Artificial
          Intelligence, Digital Marketing, DevOps, and the MERN Stack.
          <br />
          At A Square, learning goes beyond theory — we focus on real projects,
          industry exposure, and practical experience to help you stand out in
          today’s fast-moving digital world.
          <br />
          Join us and transform your skills into success — because your future
          deserves more than ordinary!
        </p>
      </section>

      {/* ===== Founder Section ===== */}
      <section className="founder-section">
        <div className="founder-text">
          <h2>Founder’s Message</h2>
          <p>
            “At A Square, we don’t just teach — we build innovators. My mission
            is to make every student industry-ready through hands-on learning
            and modern mentorship.”
          </p>
          <h4>- Sir Sarmad Sheikh</h4>
        </div>
        <div className="founder-img">
          <img src="/images/founder.jpg" alt="Founder" />
        </div>
      </section>

      {/* ===== Manager Section ===== */}
      <section className="manager-section">
        <div className="manager-img">
          <img src="/images/manager.jpg" alt="Manager" />
        </div>
        <div className="manager-text">
          <h2>Manager’s Message</h2>
          <p>
            “Behind every success is a strong team. At A Square, we ensure
            seamless coordination, creative learning, and a vision for global
            excellence.”
          </p>
          <h4>- </h4>
        </div>
      </section>

      {/* ===== Team Section ===== */}
      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-card">
            <img src="/images/team1.jpg" alt="Team Member" />
            <h4>Ali Raza</h4>
            <p>Web Developer</p>
          </div>
          <div className="team-card">
            <img src="/images/team2.jpg" alt="Team Member" />
            <h4>Hina Khalid</h4>
            <p>AI Engineer</p>
          </div>
          <div className="team-card">
            <img src="/images/team3.jpg" alt="Team Member" />
            <h4>Ahmed Khan</h4>
            <p>Marketing Lead</p>
          </div>
          <div className="team-card">
            <img src="/images/team4.jpg" alt="Team Member" />
            <h4>Fatima Noor</h4>
            <p>DevOps Engineer</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
