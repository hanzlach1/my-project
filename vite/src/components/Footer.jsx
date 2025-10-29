import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./Footer.css";

const Footer = () => {
  const [recentCourses, setRecentCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        const latest = data.slice(-3).reverse(); // Last 3 courses
        setRecentCourses(latest);
      })
      .catch((err) => console.error("Error loading courses:", err));
  }, []);

  return (
    <footer className="footer-container">
      <motion.div
        className="footer-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Brand */}
        <div className="footer-brand">
          <h2>A-SQUARE ACADEMY</h2>
          <p>
            Learn modern technologies and frameworks with hands-on, practical
            courses designed for real-world success.
          </p>
        </div>

        {/* Recent Courses */}
        <motion.div
          className="footer-section"
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <h3>RECENT COURSES</h3>
          <ul>
            {recentCourses.length > 0 ? (
              recentCourses.map((course) => (
                <li key={course._id}>
                  <Link to={`/course/${course._id}`}>{course.title}</Link>
                </li>
              ))
            ) : (
              <li className="no-course">No recent courses found.</li>
            )}
          </ul>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="footer-section"
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <h3>QUICK LINKS</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/courses">Courses</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          className="footer-section"
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <h3>CONTACT</h3>
          <ul>
            <li>Email: info@asquareacademy.com</li>
            <li>Phone: +92 300 1234567</li>
            <li>Location: Sahiwal, Pakistan</li>
          </ul>
        </motion.div>
      </motion.div>

      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p>
          © {new Date().getFullYear()} A-Square Academy — All Rights Reserved
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
