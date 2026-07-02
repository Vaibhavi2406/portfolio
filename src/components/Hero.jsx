import React, { useState, useEffect } from 'react';

import { ExternalLinkIcon, CodeIcon } from './Icons';

function Hero() {
  const words = ["Java Developer", "Full-Stack Engineer", "Problem Solver"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  // React-based typing animation
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2500); // Delay before erasing
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 100); // Typing is slower, deleting is fast

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  useEffect(() => {
    setText(words[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <section id="home">
  
      {/* Background Glow Orbs */}
      <div className="orb orb-purple"></div>
      <div className="orb orb-teal"></div>

      <div className="hero-grid">
        <div className="hero-content">
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '16px' }}>
            Hi, I'm <span className="text-gradient">Vaibhavi Likhitkar</span>
          </h1>
          
          <div className="hero-subtitle">
            I am a <span>{text}</span>
            <span className="cursor-blink">|</span>
          </div>

          <p className="hero-desc">
            I specialize in designing and engineering high-performance backend systems with Java and Spring Boot, combined with responsive, interactive frontend experiences in React.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Let's Talk</span>
              <ExternalLinkIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;