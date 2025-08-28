import React from "react";
import "./About.css";
import mananshImg from "../assets/manansh.jpg"; // ✅ use your local image

const About: React.FC = () => {
  return (
    <div className="container about">
      <h1 className="section-title">About Me</h1>

      {/* Intro Section */}
      <section className="about-intro">
        <div className="about-left">
          <img 
            src={mananshImg} 
            alt="Manansh Singh Shekhawat" 
            className="about-img" 
          />
        </div>
        <div className="about-right">
          <h2 className="about-heading">Hi, I’m Manansh 👋</h2>
          <p className="about-text">
            A passionate software engineer with experience in **Machine Learning** 
            and **Full-Stack Development**. I enjoy solving real-world problems, 
            building scalable applications, and participating in hackathons to 
            sharpen my skills. 
          </p>
          <p className="about-text">
            My journey so far includes internships in ML and Full-Stack Dev, 
            shipping projects that combine clean design with robust engineering.
          </p>
        </div>
      </section>

      {/* Highlights */}
      <section className="about-highlights">
        <div className="highlight-card">
          <h3>💻 Full-Stack Dev</h3>
          <p>Hands-on with React, Node, Django, and PostgreSQL for scalable apps.</p>
        </div>
        <div className="highlight-card">
          <h3>🤖 Machine Learning</h3>
          <p>Built ML projects during internships, focusing on practical applications.</p>
        </div>
        <div className="highlight-card">
          <h3>🚀 Hackathons</h3>
          <p>Love collaborating and creating innovative solutions under pressure.</p>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="about-projects">
        <h2 className="sub-title">Projects & Work</h2>
        <p className="about-text">
          I’ve worked on several projects ranging from full-stack apps to ML experiments. 
          Check out my repositories on GitHub 👇
        </p>
        <a
          href="https://github.com/MananshSinghshekhawat?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          🌟 View My GitHub
        </a>
      </section>

      {/* Social Links */}
      <section className="about-links">
        <h2 className="sub-title">Let’s Connect</h2>
        <div className="socials">
          <a
            href="https://github.com/MananshSinghshekhawat"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github"></i> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/manansh-singh-shekhawat-6aa397374/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
