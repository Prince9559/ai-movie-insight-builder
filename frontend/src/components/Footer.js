import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

         
        <div className="footer-column">
          <h3>AI Movie Insight Builder 🎬</h3>
          <p>
            AI Movie Insight Builder is a full-stack web application that allows
            users to explore detailed movie information using an IMDb ID.
            The platform fetches real-time movie data and generates AI-powered
            audience sentiment insights.
          </p>
          <p>
            Built with React.js, Node.js, and modern web technologies.
          </p>
          <p>© 2026 AI Movie Insight Builder. All Rights Reserved.</p>
        </div>

         
        <div className="footer-column">
          <h4>Navigation</h4>
          <ul>
            <li>Home</li>
            <li>Search Movie</li>
            <li>About Project</li>
            <li>Contact</li>
          </ul>
        </div>

         
        <div className="footer-column">
          <h4>Core Features</h4>
          <ul>
            <li>IMDb ID Search</li>
            <li>Movie Metadata Fetching</li>
            <li>AI Sentiment Analysis</li>
            <li>Audience Insight Summary</li>
            <li>Responsive UI</li>
          </ul>
        </div>

         
        <div className="footer-column">
          <h4>Technologies</h4>
          <ul>
            <li>React.js</li>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>OMDb API</li>
            <li>REST API</li>
          </ul>

          <div className="social-icons">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin size={22} />
            </a>

            <a href="mailto:your@email.com">
              <FaEnvelope size={22} />
            </a>
          </div>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        <ul>
          <li>Sitemap</li>
          <li>Privacy Policy</li>
          <li>Terms & Conditions</li>
        </ul>
      </div>
    </footer>
  );
}