import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PopularCourses from "./components/PopularCourses";
import AdminPanel from "./pages/AdminPanel";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Course from "./pages/Course";
import CourseView from "./pages/CourseView";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Services from "./pages/Services";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Popular Courses */}
        <Route path="/popular" element={<PopularCourses />} />

        {/* Authentication */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Courses */}
        <Route path="/course" element={<Course />} />
        <Route path="/course/:id" element={<CourseView />} />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminPanel />} />
        <Route path ="/contact" element={<Contact/>}/>
        <Route path ="/about" element={<About/>}/>
        <Route path="/services"element={<Services/>}/>
      </Routes>
    </div>
  );
}

export default App;
