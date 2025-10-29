import React from 'react'
import './AcademicNews.css'

const AcademicNews = () => {
  const news = [
    {
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      title: "STUDENTS WORK TOGETHER TO SOLVE A PROBLEM",
      author: "John Walter",
      comments: "12 Comments",
      description: "Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    },
    {
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      title: "STUDENTS WORK TOGETHER TO SOLVE A PROBLEM",
      author: "John Walter",
      comments: "8 Comments",
      description: "Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
    }
  ]

  return (
    <section className="academic-news">
      <div className="news-header-section">
        <div className="news-title-with-icon">
          <div className="news-cap-icon">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <h1 className="news-section-title">ACADEMIC NEWS</h1>
        </div>
        <a href="#" className="news-view-more-btn">View More News</a>
      </div>
      
      <div className="news-container">
        {news.map((item, index) => (
          <div key={index} className="news-card">
            <div className="news-image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="news-content">
              <h3 className="news-title">{item.title}</h3>
              <div className="news-meta">
                <div className="author">
                  <i className="fas fa-user"></i>
                  <span>{item.author}</span>
                </div>
                <div className="comments">
                  <i className="fas fa-comment"></i>
                  <span>{item.comments}</span>
                </div>
              </div>
              <p className="news-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AcademicNews