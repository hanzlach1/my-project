import React from "react";
import { useNavigate } from "react-router-dom";
import "./AcademicServices.css";

const AcademicServices = () => {
  const navigate = useNavigate();

  const services = {
    left: [
      {
        icon: "fas fa-code",
        title: "Web Development",
        description:
          "Master modern web technologies and frameworks to build responsive, high-performing websites and apps.",
      },
      {
        icon: "fas fa-laptop-code",
        title: "IT Support",
        description:
          "Comprehensive technical assistance for all your computing needs and software requirements.",
      },
    ],
    right: [
      {
        icon: "fas fa-user-graduate",
        title: "Career Counseling",
        description:
          "Guidance and support for career planning, job search strategies, and professional development.",
      },
      {
        icon: "fas fa-bullhorn",
        title: "Digital Marketing",
        description:
          "Learn SEO, social media marketing, and advertising strategies to grow any business online effectively.",
      },
    ],
  };

  return (
    <section className="academic-services">
      <h2 className="section-title">Our Core Services</h2>
      <p className="section-subtitle">
        Empowering learners through innovation and hands-on learning experiences 🚀
      </p>

      <div className="services-content">
        {/* Left Side Cards */}
        <div className="services-left">
          {services.left.map((service, index) => (
            <div key={index} className="service-card">
              <i className={`${service.icon} service-icon`}></i>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a href="#" className="service-link">
                Learn More <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>

        {/* Center Image Section */}
        <div className="center-content">
          <div className="center-image">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1170&q=80"
              alt="Academic Services"
            />
            <button
              className="image-btn"
              onClick={() => navigate("/services")}
            >
              View All Services
            </button>
          </div>
        </div>

        {/* Right Side Cards */}
        <div className="services-right">
          {services.right.map((service, index) => (
            <div key={index} className="service-card">
              <i className={`${service.icon} service-icon`}></i>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <a href="#" className="service-link">
                Learn More <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicServices;
