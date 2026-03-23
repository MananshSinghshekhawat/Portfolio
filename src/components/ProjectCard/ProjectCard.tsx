import React from "react";
import styles from "./ProjectCard.module.css";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <article className={`${styles.card} card`}>
      {project.image ? (
        <img className={styles.thumb} src={project.image} alt={project.title} />
      ) : (
        <div className={styles.placeholderThumb}>
          <span>{project.title.charAt(0)}</span>
        </div>
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>
        <ul className={styles.tech}>
          {project.tech.map(t => <li key={t}>{t}</li>)}
        </ul>
        <div className={styles.actions}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.linkBtn}>
              {React.createElement(FaExternalLinkAlt as any)} Live
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className={styles.linkBtn}>
              {React.createElement(FaGithub as any)} Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
