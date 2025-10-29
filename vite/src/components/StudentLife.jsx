import React, { useState } from 'react'
import './StudentLife.css'

const StudentLife = () => {
  const [isPlaying, setIsPlaying] = useState(false)

  // 👇 Facebook reel embed URL (tumhara link properly encoded)
  const facebookVideoUrl =
    "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1081421823853946%2F&show_text=false&width=500"

  return (
    <section className="student-life">
      <div className="life-container">
        {/* Left Side Form Section */}
        <div className="life-form-section">
          <div className="life-logo">
            <div className="life-logo-icon">
              <i className="fas fa-graduation-cap"></i>
            </div>
          </div>

          <div className="life-form-container">
            <form>
              <div className="life-form-group">
                <div className="life-input-container">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    className="life-input"
                    placeholder="Full Name"
                  />
                </div>
              </div>

              <div className="life-form-group">
                <div className="life-input-container">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    className="life-input"
                    placeholder="Email Address"
                  />
                </div>
              </div>

              <div className="life-form-group">
                <div className="life-input-container">
                  <i className="fas fa-lock"></i>
                  <input
                    type="password"
                    className="life-input"
                    placeholder="Enter Password"
                  />
                </div>
              </div>

              <button type="submit" className="life-btn">
                Continue
              </button>
            </form>
          </div>
        </div>

        {/* Right Side Video Section */}
        <div className="life-video-section">
          <div className="life-video-container">
            {isPlaying ? (
              <iframe
                src={facebookVideoUrl}
                style={{
                  border: "none",
                  overflow: "hidden",
                  borderRadius: "10px",
                  width: "100%",
                  aspectRatio: "16/9",
                }}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen={true}
                title="Facebook Video"
              ></iframe>
            ) : (
              <div className="life-video-placeholder">
                <div
                  className="life-play-button"
                  onClick={() => setIsPlaying(true)}
                >
                  <i className="fas fa-play"></i>
                </div>
                <div className="life-video-title">Explore Campus Life</div>
                <div className="life-video-description">
                  Take a virtual tour of our campus and student facilities
                </div>
              </div>
            )}

            <div className="life-video-info">
              <div className="life-video-stats">
                <span>
                  <i className="fas fa-eye"></i> 15K views
                </span>
                <span>
                  <i className="far fa-calendar"></i> 2 days ago
                </span>
              </div>
            </div>
          </div>

          <div className="life-explore">
            <h3>Explore the University</h3>
            <p>Discover our programs, campus life, and student opportunities</p>
            <a href="#" className="life-explore-btn">
              Take a Tour
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudentLife
