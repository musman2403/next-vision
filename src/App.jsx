import React, { useState, useEffect } from 'react';
import { Building2, Phone, MapPin, Mail, ChevronRight, Bed, Bath, Square, Activity, TrendingUp, Megaphone, CheckCircle, Quote, ArrowRight } from 'lucide-react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-content">
          <div className="logo">
            <Building2 className="logo-accent" size={28} />
            Next<span className="logo-accent">Vision</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#properties" className="nav-link">Properties</a></li>
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
          <a href="tel:923219996665" className="btn-primary">
            Call Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="section-container" style={{ display: 'flex', width: '100%', paddingBottom: '8rem' }}>
          <div className="hero-content animate-fade-in">
            <span className="section-subtitle">Excellence in Real Estate</span>
            <h1 className="hero-title">
              Find Your <br />
              <span>Dream Home</span>
            </h1>
            <p className="hero-description">
              Next Vision Real Estate Marketing & Advertisers brings you the finest and most exclusive properties in Lahore. Experience refined living with our unparalleled service and market expertise.
            </p>
            <div className="hero-buttons">
              <a href="#properties" className="btn-primary">
                Explore Properties
              </a>
              <a href="#contact" className="btn-secondary">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
        <div className="hero-background animate-fade-in delay-200">
          <img src="/images/hero.png" alt="Luxury Real Estate" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-container" style={{ paddingTop: 0 }}>
        <div className="stats-grid animate-fade-in delay-300">
          <div className="stat-item">
            <div className="stat-number">10+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5K+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">200+</div>
            <div className="stat-label">Premium Listings</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Commitment</div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section id="properties" className="section-container">
        <div className="listings-header animate-fade-in">
          <div>
            <span className="section-subtitle">Exclusive Collection</span>
            <h2 className="section-title">Featured Properties</h2>
          </div>
          <a href="#" className="btn-secondary" style={{ border: 'none', color: 'var(--gold)' }}>
            View All Properties <ArrowRight size={18} />
          </a>
        </div>
        
        <div className="listings-grid">
          {/* Listing 1 */}
          <div className="listing-card animate-fade-in delay-100">
            <div className="listing-tag">For Sale</div>
            <div className="listing-image-wrapper">
              <img src="/images/hero.png" alt="Luxury Mansion" className="listing-image" />
            </div>
            <div className="listing-content">
              <div className="listing-price">Rs 150 Million</div>
              <h3 className="listing-title">Modern Glass Mansion</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                A stunning modern mansion featuring an infinity pool and panoramic sunset views. The pinnacle of luxury living.
              </p>
              <div className="listing-details">
                <div className="listing-detail-item"><Bed size={18} /> 6 Beds</div>
                <div className="listing-detail-item"><Bath size={18} /> 8 Baths</div>
                <div className="listing-detail-item"><Square size={18} /> 10k sqft</div>
              </div>
            </div>
          </div>

          {/* Listing 2 */}
          <div className="listing-card animate-fade-in delay-200">
            <div className="listing-tag">For Rent</div>
            <div className="listing-image-wrapper">
              <img src="/images/apartment.png" alt="Modern Apartment" className="listing-image" />
            </div>
            <div className="listing-content">
              <div className="listing-price">Rs 250,000 / mo</div>
              <h3 className="listing-title">Panoramic City Apartment</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Bright and spacious modern apartment interior with breathtaking city views and contemporary minimalist furniture.
              </p>
              <div className="listing-details">
                <div className="listing-detail-item"><Bed size={18} /> 3 Beds</div>
                <div className="listing-detail-item"><Bath size={18} /> 3 Baths</div>
                <div className="listing-detail-item"><Square size={18} /> 2.2k sqft</div>
              </div>
            </div>
          </div>

          {/* Listing 3 */}
          <div className="listing-card animate-fade-in delay-300">
            <div className="listing-tag" style={{ background: '#e0e0e0', color: '#666' }}>Sold</div>
            <div className="listing-image-wrapper">
              <img src="/images/home.png" alt="Cozy Home" className="listing-image" />
            </div>
            <div className="listing-content">
              <div className="listing-price" style={{ color: 'var(--text-secondary)' }}>Off Market</div>
              <h3 className="listing-title">Suburban Family Estate</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Beautiful suburban home with a manicured front lawn and warm inviting lights, situated in a prime neighborhood.
              </p>
              <div className="listing-details">
                <div className="listing-detail-item"><Bed size={18} /> 4 Beds</div>
                <div className="listing-detail-item"><Bath size={18} /> 4 Baths</div>
                <div className="listing-detail-item"><Square size={18} /> 4.5k sqft</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="section-container">
          <div style={{ textAlign: 'center' }} className="animate-fade-in">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="section-title">Our Services</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto' }}>
              Next Vision Real Estate provides comprehensive marketing and advertising solutions tailored for the high-end real estate market.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card animate-fade-in delay-100">
              <div className="service-icon"><Megaphone size={28} /></div>
              <h3 className="service-title">Property Marketing</h3>
              <p className="service-desc">
                Strategic marketing plans that position your property to attract the most qualified buyers in the market.
              </p>
            </div>
            <div className="service-card animate-fade-in delay-200">
              <div className="service-icon"><Activity size={28} /></div>
              <h3 className="service-title">Advertising Campaigns</h3>
              <p className="service-desc">
                Targeted digital and print advertising campaigns to maximize your property's exposure and reach.
              </p>
            </div>
            <div className="service-card animate-fade-in delay-300">
              <div className="service-icon"><TrendingUp size={28} /></div>
              <h3 className="service-title">Market Analysis</h3>
              <p className="service-desc">
                In-depth analysis of market trends to determine optimal pricing and investment strategies for your portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-container">
        <div style={{ textAlign: 'center' }} className="animate-fade-in">
          <span className="section-subtitle">Client Stories</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>
        
        <div className="testimonials-grid">
          <div className="testimonial-card animate-fade-in delay-100">
            <Quote size={48} className="quote-icon" />
            <p className="testimonial-text">
              "Working with Next Vision was absolutely incredible. They helped us find the perfect commercial space for our new office quickly and negotiated a fantastic rate. Highly recommended!"
            </p>
            <div className="testimonial-author">
              <img src="/images/avatar-1.png" alt="Client" className="author-image" />
              <div className="author-info">
                <h4>Ahmad Raza</h4>
                <p>Business Owner</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial-card animate-fade-in delay-200">
            <Quote size={48} className="quote-icon" />
            <p className="testimonial-text">
              "Their marketing strategy is top-notch. They managed to sell our luxury apartment in less than two weeks, bringing in very qualified buyers right from the start."
            </p>
            <div className="testimonial-author">
              <img src="/images/avatar-2.png" alt="Client" className="author-image" />
              <div className="author-info">
                <h4>Sara Khan</h4>
                <p>Real Estate Investor</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card animate-fade-in delay-300">
            <Quote size={48} className="quote-icon" />
            <p className="testimonial-text">
              "The professionalism and market knowledge at Next Vision are unmatched. They guided us entirely through buying our first luxury home in Lahore effortlessly."
            </p>
            <div className="testimonial-author">
              <img src="/images/avatar-3.png" alt="Client" className="author-image" />
              <div className="author-info">
                <h4>Usman Ali</h4>
                <p>Homeowner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-container" style={{ paddingTop: '2rem' }}>
        <div className="contact-grid">
          <div className="contact-info-wrapper animate-fade-in">
            <span className="section-subtitle">Get In Touch</span>
            <h2 className="section-title">Let's Talk About Your Property</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>
              Whether you're looking to buy, sell, or simply want to explore your options, our team of experts is ready to assist you.
            </p>
            
            <div className="contact-item">
              <div className="contact-icon"><MapPin size={24} /></div>
              <div>
                <h4 className="contact-item-title">Office Location</h4>
                <p className="contact-item-text">1-A Butt Commercial Center, 9 Defence Rd,<br/>Sadhoki, Lahore, 54600, Pakistan</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon"><Phone size={24} /></div>
              <div>
                <h4 className="contact-item-title">Call Us</h4>
                <p className="contact-item-text">92 321 9996665</p>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon"><Mail size={24} /></div>
              <div>
                <h4 className="contact-item-title">Email Us</h4>
                <p className="contact-item-text">info@nextvision.com.pk</p>
              </div>
            </div>
          </div>
          
          <div className="animate-fade-in delay-200">
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }}>
              <div className="form-group">
                <input type="text" className="form-control" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" className="form-control" placeholder="Email Address" required />
              </div>
              <div className="form-group">
                <input type="tel" className="form-control" placeholder="Phone Number" required />
              </div>
              <div className="form-group">
                <textarea className="form-control" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <div className="logo">
              <Building2 className="logo-accent" size={28} />
              Next<span className="logo-accent">Vision</span>
            </div>
            <p className="footer-desc">
              Redefining luxury real estate in Lahore. We connect discerning buyers with exceptional properties through unparalleled marketing and expertise.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', color: '#a0aab2' }}>
              <CheckCircle style={{ color: 'var(--gold)' }} />
              <span>Licensed & Verified Agency</span>
            </div>
          </div>
          
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              <a href="#home" className="footer-link">Home</a>
              <a href="#properties" className="footer-link">Featured Properties</a>
              <a href="#services" className="footer-link">Our Services</a>
              <a href="#" className="footer-link">Privacy Policy</a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-links">
              <a href="https://maps.app.goo.gl/xkaHygqX8iQK95aT9" target="_blank" rel="noopener noreferrer" className="footer-link">
                View on Google Maps <ArrowRight size={16} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-link">
                Facebook
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-link">
                Instagram
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Next Vision Real Estate Marketing & Advertisers. All rights reserved.</p>
          <p>Designed for excellence.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
