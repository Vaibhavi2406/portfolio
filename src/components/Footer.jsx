import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        {/* Social Profile links */}
        <div className="footer-socials">
          <a
            href="https://github.com/vaibhavi"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/vaibhavi-likhitkar"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href="mailto:likhitkarvaibhavi@gmail.com"
            className="social-link"
            aria-label="Send Email"
          >
            <MailIcon size={20} />
          </a>
        </div>

        {/* Footer Quick Links */}
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <p className="footer-copy">
          © {new Date().getFullYear()} Vaibhavi Likhitkar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;