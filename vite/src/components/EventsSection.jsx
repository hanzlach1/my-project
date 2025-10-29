import React from 'react'
import './EventsSection.css'

const EventsSection = () => {
  const events = [
    {
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
      title: "UNWIND IN MODERN GUEST ROOMS FEATURING SOUND",
      description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
      date: "19 January 2019",
      location: "Hilton Quebec",
      time: "9.00 AM - 2.00 PM"
    },
    {
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
      title: "JOIN ROMAN CATHOLIC MASS AT CORPUS",
      description: "Lorem ipsum has been the industry's standard dummy text.",
      date: "19 January 2019",
      location: "Hilton Quebec",
      time: "9.00 AM - 2.00 PM"
    }
  ]

  return (
    <section className="events-section">
      <div className="section-header-events">
        <div className="header-left">
          <i className="fas fa-graduation-cap cap-icon-events"></i>
          <h2 className="section-title-events">ACADEMY EVENTS</h2>
        </div>
        <button className="view-all-btn-events">View All Events</button>
      </div>
      
      <div className="events-container">
        {events.map((event, index) => (
          <div key={index} className="event-card">
            <div className="event-image">
              <img src={event.image} alt={event.title} />
            </div>
            <div className="event-content">
              <h3 className="event-title">{event.title}</h3>
              <p className="event-description">{event.description}</p>
              <div className="event-details">
                <div className="event-detail">
                  <i className="far fa-calendar"></i>
                  <span>{event.date}</span>
                </div>
                <div className="event-detail">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{event.location}</span>
                </div>
                <div className="event-detail">
                  <i className="far fa-clock"></i>
                  <span>{event.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default EventsSection