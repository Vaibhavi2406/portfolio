import React from 'react';
import {
  JavaIcon,
  SpringIcon,
  ReactIcon,
  JsIcon,
  HtmlIcon,
  CssIcon,
  GitIcon,
  DatabaseIcon,
  CodeIcon
} from './Icons';

function Skills() {
  const skillCategories = [
    {
      title: "Backend & Core",
      skills: [
        { name: "Core Java & OOP", level: 90, icon: <JavaIcon size={20} /> },
        { name: "Spring Boot / MVC", level: 85, icon: <SpringIcon size={20} /> },
        { name: "RESTful Web Services", level: 85, icon: <CodeIcon size={20} /> },
        { name: "Data Structures & Algos", level: 80, icon: <JavaIcon size={20} /> }
      ]
    },
    {
      title: "Frontend & UI",
      skills: [
        { name: "React.js", level: 80, icon: <ReactIcon size={20} /> },
        { name: "JavaScript (ES6+)", level: 85, icon: <JsIcon size={20} /> },
        { name: "HTML5 & CSS3", level: 90, icon: <HtmlIcon size={20} /> },
        { name: "Responsive UI Design", level: 85, icon: <CssIcon size={20} /> }
      ]
    },
    {
      title: "Databases & Storage",
      skills: [
        { name: "MySQL / SQL", level: 85, icon: <DatabaseIcon size={20} /> },
        { name: "PostgreSQL", level: 75, icon: <DatabaseIcon size={20} /> },
        { name: "Hibernate / JPA", level: 80, icon: <JavaIcon size={20} /> },
        { name: "Database Design", level: 80, icon: <DatabaseIcon size={20} /> }
      ]
    },
    {
      title: "DevTools & Workflow",
      skills: [
        { name: "Git & Version Control", level: 85, icon: <GitIcon size={20} /> },
        { name: "Maven / Build Tools", level: 80, icon: <JavaIcon size={20} /> },
        { name: "Postman / API Testing", level: 90, icon: <CodeIcon size={20} /> },
        { name: "Vite & Build pipelines", level: 75, icon: <ReactIcon size={20} /> }
      ]
    }
  ];

  return (
    <section id="skills">
      <div className="section-header">
        <h2>Technical Stack</h2>
        <p>My toolbox of languages, frameworks, databases, and development tooling.</p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="skills-category glass-card">
            <h3 className="text-gradient">{category.title}</h3>
            
            <div className="skills-list">
              {category.skills.map((skill, sIndex) => (
                <div key={sIndex} className="skill-row">
                  <div className="skill-icon-wrapper">
                    {skill.icon}
                  </div>
                  <div className="skill-info">
                    <div className="skill-name-row">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div 
                        className="skill-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;