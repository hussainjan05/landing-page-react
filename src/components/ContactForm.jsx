import React, { useState } from 'react';


const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message sent! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section className="contact-form-section">
      <div className="container">
        <div className="section-header">
          <h2>GET IN TOUCH</h2>
          <p className="subtitle">
            Please fill out the form below to send us an email and we will get back to you as soon as possible.
          </p>
        </div>

        <div className="contact-content">
          <div className="form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                SEND MESSAGE
              </button>
            </form>
          </div>

          <div className="contact-info">
            <h3>Contact Info</h3>
            <div className="contact-item">
              <h4>Address</h4>
              <p>4321 California St, San Francisco, CA 12345</p>
            </div>
            <div className="contact-item">
              <h4>Phone</h4>
              <p>+1 123 456 1234</p>
            </div>
            <div className="contact-item">
              <h4>Email</h4>
              <p>info@company.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;