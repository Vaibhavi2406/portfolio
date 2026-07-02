import React, { useState } from 'react';
import { MailIcon, LinkedinIcon, GithubIcon } from './Icons';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear validation error when typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate form submission to backend/server
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      }, 1500);
    }
  };

  const contactChannels = [
    {
      title: "Email",
      value: "likhitkarvaibhavi@gmail.com",
      link: "mailto:likhitkarvaibhavi@gmail.com",
      icon: <MailIcon size={22} />,
      btnLabel: "Send an email"
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/vaibhavi",
      link: "https://linkedin.com/in/vaibhavi",
      icon: <LinkedinIcon size={22} />,
      btnLabel: "Let's connect"
    },
    {
      title: "GitHub",
      value: "github.com/vaibhavi",
      link: "https://github.com/vaibhavi",
      icon: <GithubIcon size={22} />,
      btnLabel: "Follow my repos"
    }
  ];

  return (
    <section id="contact">
      <div className="section-header">
        <h2>Get In Touch</h2>
        <p>Feel free to reach out for internship opportunities, project collaborations, or general technical inquiries.</p>
      </div>

      <div className="contact-grid">
        {/* Left Side: Contact Channels */}
        <div className="contact-info">
          {contactChannels.map((channel, index) => (
            <div key={index} className="contact-info-card glass-card">
              <div className="contact-icon-box">
                {channel.icon}
              </div>
              <div className="contact-text-box">
                <h4>{channel.title}</h4>
                <p style={{ marginBottom: '8px' }}>{channel.value}</p>
                <a 
                  href={channel.link} 
                  target={channel.link.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="project-btn"
                  style={{ fontSize: '0.85rem', display: 'inline-flex' }}
                >
                  {channel.btnLabel} &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Interactive Contact Form */}
        <div className="contact-form-card glass-card">
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="John Doe"
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="john@example.com"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Project Collaboration"
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Tell me about your project..."
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              style={{ justifyContent: 'center', marginTop: '8px' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending Message...' : 'Send Message'}
            </button>

            {submitSuccess && (
              <div className="toast">
                ✓ Message sent successfully! I will get back to you shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;