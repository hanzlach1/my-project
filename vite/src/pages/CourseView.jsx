import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./CourseView.css";

const CourseView = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCourse(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load course.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="cv-loading">Loading course...</p>;
  if (error) return <p className="cv-error">{error}</p>;
  if (!course) return <p className="cv-error">Course not found!</p>;

  return (
    <>
      {/* ✅ Navbar */}
      <Navbar />

      {/* 📘 Course Content */}
      <motion.div
        className="cv-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Header Section */}
        <motion.div
          className="cv-header"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <motion.div
            className="cv-image-wrapper"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={
                course.image.startsWith("http")
                  ? course.image
                  : `http://localhost:5000${course.image.replace(/\\/g, "/")}`
              }
              alt={course.title}
              className="cv-image"
            />
          </motion.div>

          <div className="cv-info">
            <motion.h1
              className="cv-title"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {course.title}
            </motion.h1>
            <motion.p
              className="cv-duration"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              ⏱ {course.duration}
            </motion.p>
            <motion.p
              className="cv-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {course.description}
            </motion.p>
          </div>
        </motion.div>

        {/* Outline Section */}
        <motion.div
          className="cv-outline"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2>📘 Course Outline</h2>
          {course.outline.map((week, idx) => (
            <motion.div
              key={idx}
              className="cv-week"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3>
                Week {week.weekNumber}: <span>{week.weekTitle}</span>
              </h3>
              <ul>
                {week.topics.map((topic, tIdx) => (
                  <li key={tIdx}>{topic}</li>
                ))}
              </ul>
              {week.miniProject && (
                <p className="cv-mini">
                  <strong>Mini Project:</strong> {week.miniProject}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <Footer />
    </>
  );
};

export default CourseView;
