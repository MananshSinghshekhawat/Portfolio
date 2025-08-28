import React from "react";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import { projects } from "../utils/projects";

const Projects: React.FC = () => {
  return (
    <div className="container">
      <h1 className="section-title">Projects</h1>
      <div className="grid grid-3">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  );
};
export default Projects;
