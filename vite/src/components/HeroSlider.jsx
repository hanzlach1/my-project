import React, { useState, useEffect } from 'react'
import './HeroSlider.css'

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      background: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
      title: "Academic Excellence",
      description: "Empowering students through knowledge, innovation, and creativity to achieve global success.",
      buttonText: "Learn More"
    },
    {
      background: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
      title: "Modern Learning",
      description: "Discover a world of modern teaching techniques and real-world learning experiences.",
      buttonText: "Explore Courses"
    },
    {
      background: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      title: "Inspiring Minds",
      description: "Join our community of passionate learners and build a successful future.",
      buttonText: "Join Now"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.background})` }}
        >
          <div className="overlay"></div>
          <div className="slide-content">
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <a href="#">{slide.buttonText}</a>
          </div>
        </div>
      ))}

      <div className="dots">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></div>
        ))}
      </div>
    </section>
  )
}

export default HeroSlider