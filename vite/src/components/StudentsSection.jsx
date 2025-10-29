import React from 'react'
import './StudentsSection.css'

const StudentsSection = () => {
  const studentImages = [
    "/students/1.jpg",
    "/students/2.jpg",
    "/students/3.jpg",
    "/students/4.jpg",
    "/students/5.jpg",
    "/students/6.jpg",
    "/students/7.jpg",
    "/students/8.jpg",
    "/students/9.jpg"
  ]

  return (
    <section className="students-section">
      <div className="content-container">
        {/* Left Side Content */}
        <div className="left-content">
          <i className="fas fa-graduation-cap cap-icon"></i>
          <p className="academy-text">
            At A Square Academy, we take immense pride in our diverse and talented student community. Our students come from various backgrounds and cultures, creating a rich learning environment that fosters creativity, critical thinking, and collaboration. Through our comprehensive curriculum and supportive faculty, we empower each student to reach their full potential and become future leaders in their chosen fields. The success stories of our graduates stand as a testament to the quality education and holistic development we provide at A Square Academy.
          </p>
        </div>
        
        {/* Right Side Images - 3x3 grid */}
        <div className="images-grid">
          {studentImages.map((image, index) => (
            <div key={index} className="student-image">
              <img src={image} alt={`Student ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StudentsSection
