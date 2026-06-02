// =
// Contact.js - THE CONTACT FORM SECTION
// =
// Shows contact info on the left and a form on the right.
// The form shows a success message after submission.

import { useState } from 'react';

function Contact() {
  // STATE// Track form field values
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // Track whether form was submitted successfully
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes - update state when user types
  const handleChange = (e) => {
    const { name, value } = e.target; // Get input name and value
    setFormData((prev) => ({
      ...prev,      // Keep existing values
      [name]: value, // Update only the changed field
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    // In a real app, you'd send data to a server here
    setSubmitted(true); // Show success message
  };

  return (
    <section className="contact" id="contact">
      {/* Background image with overlay */}
      <div className="contact-bg">
        <img src="./images/contact-bg.jpg" alt="" />
      </div>
      <div className="contact-overlay" />

      <div className="container">
        <div className="contact-grid">
          {/* Left: Contact information */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              We would love to hear from you. Whether you have questions
              about our collection, want to discuss a custom piece, or
              simply wish to share your Shibumi experience.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-label">Visit Our Studio</span>
                <span className="contact-value">
                  123 Shigaraki Pottery Lane<br />
                  Koka, Shiga 529-1801, Japan
                </span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Email Us</span>
                <span className="contact-value">hello@shibumistudio.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Call Us</span>
                <span className="contact-value">+81 748-XX-XXXX</span>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="contact-form-wrapper">
            {!submitted ? (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us what is on your mind..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Send Message
                </button>
              </form>
            ) : (
              // Success message shown after form submission
              <div className="form-success active">
                <p>Thank you for reaching out. We will respond within 24 hours.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
