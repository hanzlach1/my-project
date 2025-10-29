import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import './PopularCourses.css';

const PopularCourses = () => {
  const navigate = useNavigate(); // ✅ useNavigate hook
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses/popular")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error fetching popular courses:", err));
  }, []);

  return (
    <section className="popular-courses">
      <div className="section-header">
        <h2>POPULAR COURSES</h2>
        <button onClick={() => navigate("/course")}>View All Courses</button>
      </div>

      <div className="courses-container">
        {courses.map(course => (
          <div
            key={course._id}
            className="course-card"
            onClick={() => navigate(`/course/${course._id}`)}
          >
            <div className="course-image">
              <img
                src={
                  course.image.startsWith("http")
                    ? course.image
                    : `http://localhost:5000${course.image.replace(/\\/g, "/")}`
                }
                alt={course.title}
              />
            </div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <span>{course.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularCourses;
