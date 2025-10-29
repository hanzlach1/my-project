import React, { useState } from "react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import SearchOverlay from "../components/SearchOverlay";
import AcademicAbout from "../components/AcademicAbout";
import PopularCourses from "../components/PopularCourses";
import AcademicServices from "../components/AcademicServices";
import StudentsSection from "../components/StudentsSection";
import EventsSection from "../components/EventsSection";
import PartnersSection from "../components/PartnersSection";
import AcademicRecords from "../components/AcademicRecords";
import StudentLife from "../components/StudentLife";
import AcademicTeachers from "../components/AcademicTeachers";
import AcademicNews from "../components/AcademicNews";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

const Home = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
  };

  return (
    <div className="Home">
      <TopBar />
      <Navbar onSearchClick={handleSearchClick} />
      <HeroSlider />
      <SearchOverlay isOpen={isSearchOpen} onClose={handleCloseSearch} />

      {/* 🟢 Main content container */}
      <div className="container">
        <AcademicAbout />
        <PopularCourses />
        <Testimonials />
        <AcademicServices />
        <StudentsSection />
        <EventsSection />
        <PartnersSection />
        <AcademicRecords />
        <StudentLife />
        <AcademicTeachers />
        <AcademicNews />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
