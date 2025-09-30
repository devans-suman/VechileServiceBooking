import React from 'react';
import { Link } from 'react-router-dom';
import '../Styles/HomePage.css';

export default function HomePage() {
  const services = [
    {
      id: 'general-maintenance',
      title: '🛠️ General Maintenance',
      description: 'Routine checkups, fluid top-ups, and inspections to keep your vehicle in top shape.',
    },
    {
      id: 'oil-change',
      title: '🛢️ Oil Change',
      description: 'Quick and clean oil replacement with premium-grade lubricants.',
    },
    {
      id: 'tire-care',
      title: '🚗 Tire & Wheel Care',
      description: 'Alignment, rotation, and balancing for a smoother, safer ride.',
    },
    {
      id: 'ac-service',
      title: '❄️ AC Service',
      description: 'Cooling system diagnostics, gas refill, and filter cleaning.',
    },
  ];

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          {/* <div className="logo">🚗</div> */}
          <div className="company-name">Vehicle Service Booking</div>
        </div>
        <nav className="nav">
          
          <div className="dropdown">
            <button className="dropbtn">Services ▾</button>
            <div className="dropdown-content">
              {services.map(service => (
                <a key={service.id} href={`#${service.id}`}>{service.title}</a>
              ))}
            </div>
          </div>
          <Link to="/login">Login</Link>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href="#help">Help</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Your Car in Our Care</h1>
            <p>Precision service. Trusted mechanics. Delivered to your doorstep.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          {services.map(service => (
            <div key={service.id} id={service.id} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          We’re a team of certified professionals dedicated to making car care simple,
          transparent, and accessible. With years of experience and a passion for precision,
          we bring the garage to your doorstep.
        </p>
      </section>
      <section className="contact" id="contact">
        <h2>Contact</h2>
        <p>Email: support@autodrive.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Location: Coimbatore, India</p>
      </section>
 
      <section className="help" id="help">
        <h2>Help & Support</h2>
        <p>Need assistance? Our support team is available 24/7 to help you with any queries.</p>
      </section>
    </div>
  );
}
