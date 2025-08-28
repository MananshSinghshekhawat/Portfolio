import React from "react";
import Hero from "../components/Hero/Hero";
import { Link } from "react-router-dom";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <Hero />

      {/* Welcome Section */}
      <section className="welcome-section fade-in">
        <h2 className="home-title"> Welcome to My Portfolio</h2>
        <p className="home-subtitle">
          I craft modern, creative, and scalable digital solutions with a blend
          of performance, design, and innovation.
        </p>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card highlight">
          <h3> Fast Development</h3>
          <p>Delivering projects quickly with optimized, maintainable code.</p>
        </div>
        <div className="feature-card">
          <h3> Creative UI/UX</h3>
          <p>Modern design systems with delightful user experiences.</p>
        </div>
        <div className="feature-card highlight">
          <h3> Performance</h3>
          <p>High-speed, optimized apps for smooth experiences.</p>
        </div>
        <div className="feature-card">
          <h3> Secure & Scalable</h3>
          <p>Robust, future-proof applications with data safety in mind.</p>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview">
        <h2> About Me</h2>
        <p>
          I’m <strong>Manansh Singh Shekhawat</strong>, a passionate software
          engineer with experience in full-stack development and machine
          learning. I’ve built scalable apps, contributed to hackathons, and
          love solving real-world problems.
        </p>
        <Link to="/about" className="btn-link">
          Read More →
        </Link>
      </section>

      {/* Skills Section */}
      <section className="skills">
        <h2>🛠 Skills</h2>
        <div className="skills-grid">
          <span>React</span>
          <span>TypeScript</span>
          <span>Node.js</span>
          <span>Django</span>
          <span>PostgreSQL</span>
          <span>Machine Learning</span>
        </div>
      </section>

      {/* Projects Preview */}
      <section className="projects-preview">
        <h2> Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">AI Chatbot</div>
          <div className="project-card">E-commerce Platform</div>
          <div className="project-card">Portfolio Website</div>
        </div>
        <Link to="/projects" className="btn-link">
          View All Projects →
        </Link>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2> Let’s Work Together</h2>
        <p>
          Got an exciting idea? Let’s build something amazing! I’m open to
          collaborations, freelance projects, and hackathons.
        </p>
        <Link to="/contact" className="btn-primary">
          Contact Me
        </Link>
      </section>
    </div>
  );
};

export default Home;
