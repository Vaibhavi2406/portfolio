import React from 'react';
import {
  GithubIcon,
  ExternalLinkIcon,
  SpringIcon,
  ReactIcon,
  CodeIcon
} from './Icons';

function Projects() {
  const projects = [
    {
      title: "Real-Time Crowd Safety and Sentiment Analysis Monitoring for Public Safety",
      type: "Project",
      description: "Developed a real-time crowd monitoring system using audio and visual data. Implemented YOLOv5 for crowd detection and density analysis. Used DeepFace for emotion recognition and abnormal behavior monitoring. Applied Whisper and TextBlob for speech-to-text and sentiment analysis. Designed a dashboard for live alerts, analytics, and public safety insights.",
      technologies: ["Python", "OpenCV", "YOLOv5", "DeepFace", "Whisper", "TextBlob", "Machine Learning", "Computer Vision"],
      icon: <CodeIcon size={48} className="project-image-icon" />,
      github: "https://github.com/vaibhavi/crowd-safety",
      demo: "https://github.com/vaibhavi/crowd-safety",
      gradient: "linear-gradient(135deg, hsl(180 100% 45% / 0.3) 0%, hsl(270 95% 65% / 0.3) 100%)"
    },
    {
      title: "Software Intern – Arin Energy",
      type: "Experience",
      description: "Worked on frontend design and UI development for web applications. Developed an Automation Billing System using Python. Performed data extraction, verification, preprocessing, and bill formatting. Created dashboards and automated reporting workflows.",
      technologies: ["Python", "React.js", "UI/UX"],
      icon: <CodeIcon size={48} className="project-image-icon" />,
      github: "https://github.com/vaibhavi/arin-energy",
      demo: "https://github.com/vaibhavi/arin-energy",
      gradient: "linear-gradient(135deg, hsl(224 25% 18% / 0.3) 0%, hsl(180 100% 45% / 0.3) 100%)"
    },
    {
      title: "HR Intern – Team Greenovator Pvt. Ltd.",
      type: "Experience",
      description: "Assisted in HR operations and recruitment activities. Supported employee engagement and documentation processes.",
      technologies: ["HR Operations", "Recruitment"],
      icon: <CodeIcon size={48} className="project-image-icon" />,
      github: "#",
      demo: "#",
      gradient: "linear-gradient(135deg, hsl(270 95% 65% / 0.3) 0%, hsl(224 25% 18% / 0.3) 100%)"
    }
  ];

  return (
    <section id="projects">
      <div className="section-header">
        <h2>Projects</h2>
          <p>My professional experience spans designing scalable backend systems, crafting full‑stack web applications, and integrating AI‑driven solutions to solve real‑world challenges.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass-card">
            {/* Project Header Thumbnail */}
            <div className="project-image" style={{ background: project.gradient }}>
              {project.icon}
            </div>

            {/* Project Content details */}
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-label">{project.type}</p>
              <p className="project-desc">{project.description}</p>
              
              {/* Tech Badges */}
              <div className="project-tech">
                {project.technologies.map((tech, tIndex) => (
                  <span key={tIndex} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  <GithubIcon size={16} />
                  <span>Codebase</span>
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  <ExternalLinkIcon size={16} />

                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;