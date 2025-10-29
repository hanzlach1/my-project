import React from "react";
import "./Testimonials.css";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Hanzla Shahid",
    role: "Full Stack Developer",
    image: "/hanzila.jpg", 
    message:
      "A2 Skills Academy helped me build real-world projects and master React and Node.js. The instructors are amazing!",
  },
  {
    name: "Ali Raza",
    role: "MERN Stack Intern",
    image: "/ali.jpg",
    message:
      "The hands-on approach and project-based learning gave me the confidence to start freelancing. Highly recommended!",
  },
  {
    name: "Sara Ahmed",
    role: "Web Designer",
    image: "/sara.jpg",
    message:
      "The academy environment is so friendly and supportive. I learned more in 3 months than I did in a year elsewhere!",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2 className="testimonial-title">What Our Students Say</h2>
      <div className="testimonials-container">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <FaQuoteLeft className="quote-icon" />
            <p className="testimonial-message">“{t.message}”</p>
            <div className="testimonial-user">
              <img src={t.image} alt={t.name} />
              <div>
                <h4>{t.name}</h4>
                <span>{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
