import { useState } from 'react';
import './Contact.css';

// Import de l'image de background
import bck2 from '../assets/bck2.jpg';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous pouvez ajouter la logique d'envoi du formulaire
    console.log('Formulaire soumis:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact">
      {/* Header Banner Section - CONTACT US */}
      <section className="contact-banner" style={{ backgroundImage: `url(${bck2})` }}>
        <div className="banner-content">
          <h1>CONTACT US</h1>
        </div>
      </section>

      {/* Main Content Area - Two Columns */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-content">
            {/* Left Column - Contact Form */}
            <div className="contact-form-container">
              <h2>We would love to hear from you.</h2>
              <p>If you have any query or any type of suggestion, you can contact us here. We would love to hear from you.</p>
              
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Your email"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  SEND MESSAGE
                </button>
              </form>
            </div>

            {/* Right Column - Contact Information */}
            <div className="contact-info">
              {/* Visit Us Section */}
              <div className="info-section">
                <h3>Visit Us</h3>
                <p>UET Lahore, Punjab, Pakistan</p>
                <p>Phone: +923039898987</p>
              </div>

              {/* Get In Touch Section */}
              <div className="info-section">
                <h3>Get In Touch</h3>
                <p>You can get in touch with us on this provided email.</p>
                <p>Email: hmjawad087@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;





