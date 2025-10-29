import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Services.css";
import { FaCode, FaBrain, FaBullhorn, FaCloud, FaLayerGroup } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Development",
      desc: "Build stunning, responsive websites using modern technologies like React, Node.js, and MongoDB.",
    },
    {
      icon: <FaBrain />,
      title: "Artificial Intelligence",
      desc: "Leverage the power of AI with hands-on projects in machine learning, automation, and data intelligence.",
    },
    {
      icon: <FaBullhorn />,
      title: "Digital Marketing",
      desc: "Master social media, SEO, and paid campaigns to grow your brand and business reach effectively.",
    },
    {
      icon: <FaCloud />,
      title: "DevOps & Cloud",
      desc: "Get real-world experience with CI/CD pipelines, Docker, and cloud deployments.",
    },
    {
      icon: <FaLayerGroup />,
      title: "MERN Stack",
      desc: "Learn the full MERN stack — MongoDB, Express, React, and Node — to become a full-stack developer.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="services-container">
        <div className="services-header">
          <h1>Our Services</h1>
          <p>
            Empowering your growth through expert-led training, innovation, and hands-on learning experiences.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => (
            <div key={idx} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;
