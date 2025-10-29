import React from 'react'
import './AcademicTeachers.css'

const AcademicTeachers = () => {
  const teachers = [
    {
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      name: "CASSANDRA MUELLER",
      title: "English Lecturer"
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      name: "ALIZEN ANDERSON",
      title: "Senior Lecturer"
    },
    {
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      name: "MARGARET GREY",
      title: "Biology Professor"
    }
  ]

  return (
    <section className="academic-teachers">
      <div className="teachers-header-section">
        <h1 className="teachers-section-title">ACADEMIC TEACHERS</h1>
        <a href="#" className="teachers-view-all-btn">View All Teachers</a>
      </div>
      
      <div className="teachers-container">
        {teachers.map((teacher, index) => (
          <div key={index} className="teacher-card">
            <div className="teacher-image">
              <img src={teacher.image} alt={teacher.name} />
            </div>
            <div className="teacher-info">
              <h3 className="teacher-name">{teacher.name}</h3>
              <p className="teacher-title">{teacher.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AcademicTeachers