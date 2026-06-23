import React from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import { projects } from "../utils/projects";
import "./Projects.css";

const Projects: React.FC = () => {
  return (
    <section className="projects-section">
      <div className="container">
        <div className="projects-header">
          <h1 className="section-title">Featured Projects</h1>
          <p className="section-subtitle">
            A showcase of my work across full-stack applications, AI/ML solutions, and system-level programming.
          </p>
        </div>
        <div className="grid grid-3">
          {projects.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
};

export default Projects;
