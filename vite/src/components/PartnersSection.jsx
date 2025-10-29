import React from "react";
import "./PartnersSection.css";

const PartnersSection = () => {
  // 👇 Replace these image paths with your own logos (inside /public/images)
  const partners = [
    { img: "/images/google.png", name: "Google" },
    { img: "/images/microsoft.png", name: "Microsoft" },
    { img: "/images/amazon.png", name: "Amazon" },
    { img: "/images/meta.png", name: "Meta" },
    { img: "/images/netflix.png", name: "Netflix" },
  ];

  return (
    <section className="partners-section">
      <h2 className="partners-heading">Partners</h2>

      <div className="partners-slider">
        <div className="partners-track">
          {partners.concat(partners).map((partner, index) => (
            <div key={index} className="partner-item">
              <img
                src={partner.img}
                alt={partner.name}
                className="partner-logo"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
