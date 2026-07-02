import React from 'react';
import educationImg from '../assets/education_icon.png';
import codeImg from '../assets/code_icon.png';
import { FaGraduationCap, FaCode, FaRobot, FaMapMarkerAlt } from 'react-icons/fa';

function About() {


  const coreFocusAreas = [
    { icon: educationImg, title: "B.Tech CSE‑AIML (2022–2026)" },
    { icon: codeImg, title: "Frontend Developer" },
    { icon: <FaRobot className="highlight-icon highlight-ai" />, title: "AI & Machine Learning Enthusiast" },
    { icon: <FaMapMarkerAlt className="highlight-icon highlight-location" />, title: "Nagpur, Maharashtra" }
  ];

  return (
    <section id="about">
      <div className="section-header">
        <h2>About Me</h2>
        
      </div>

      <div className="about-grid">
        {/* Left Side: Profile Glass Card */}
        <div className="about-card-container">
          <div className="about-profile-card glass-card">
            <div className="avatar-placeholder">
              <span>VL</span>
            </div>
            <div className="profile-info">
              <h3>Vaibhavi Likhitkar</h3>
              <p>Java & Fullstack Developer</p>
              
            </div>
          </div>
        </div>

        {/* Right Side: Professional Biography & Focus Areas */}
        <div className="about-details">
          <h3>Frontend Developer | AI Enthusiast</h3>
          <p className="about-text">
            I am a software engineer specializing in Java technologies, dedicated to building high-performance, robust, and scalable backend applications. With a strong foundation in Spring Boot, REST APIs, and database design, I enjoy translating complex logic into smooth, secure, and intuitive web solutions.
          </p>
          <p className="about-text" style={{ marginBottom: '32px' }}>
            Beyond the backend, I leverage React.js to craft polished user interfaces, ensuring seamless data flow from the database to the screen. My design philosophy revolves around clean structure, clean interfaces, and developer efficiency.
          </p>

          <div className="stats-grid">
            {coreFocusAreas.map((focus, index) => (
              <div key={index} className="about-stat-card glass-card">
                <h4 className="text-gradient">{focus.icon} {focus.title}</h4>
                {focus.desc && <p>{focus.desc}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;