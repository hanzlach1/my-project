import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";
import "./Course.css";

const Course = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* ✅ Navbar at top */}
      <Navbar />

      <div className="courses-page">
        {/* 🔹 Header */}
        <header className="courses-header">
          <h1>All Courses</h1>
          <p>Explore all learning opportunities designed for you 🚀</p>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <i className="fas fa-search"></i>
          </div>
        </header>

        {/* 🔹 Course Grid */}
        <div className="course-grid">
          {filteredCourses.map((course) => (
            <div
              key={course._id}
              className="course-card"
              onClick={() => navigate(`/course/${course._id}`)}
            >
              <div className="course-image">
                <img
                  src={
                    course.image?.startsWith("http")
                      ? course.image
                      : `http://localhost:5000${course.image.replace(/\\/g, "/")}`
                  }
                  alt={course.title}
                />
              </div>
              <div className="course-info">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span>
                    <i className="far fa-clock"></i> {course.duration}
                  </span>
                  {course.popular && (
                    <span className="popular-tag">Popular</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Course;
