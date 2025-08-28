import React from "react";
import "./Skills.css";

const skills = {
  "Languages": ["TypeScript", "JavaScript", "Python", "C/C++" , "java"],
  "Frontend": ["React", "React Native", "Redux Toolkit", "CSS Modules" , "tailwindcss" , "Bootstrap"],
  "Backend": ["Node.js", "Express.js", "Django REST"],
  "Databases": ["PostgreSQL", "MySQL",  "Firebase"],
  "Tools": ["Git", "Docker" , "n8n", "Postman", "Figma"] , 
  "AI/ML": ["GenAI (ChatGPT, Bard etc)", "TensorFlow", "scikit-learn"],
  "Other": ["Agile Methodologies", "RESTful API Design", "Unit Testing (Jest, Mocha)"],
  "Skills": ["Problem Solving(DSA , OOPS)", "Team Collaboration", "Effective Communication", "Adaptability", "Time Management"]
};

const SkillBadge: React.FC<{ label: string }> = ({ label }) => (
  <span className="skill-badge">{label}</span>
);

const Skills: React.FC = () => {
  return (
    <div className="container">
      <h1 className="section-title">Skills</h1>
      {Object.entries(skills).map(([group, list]) => (
        <section key={group} className="card skill-card">
          <h3 className="skill-group">{group}</h3>
          <div>{list.map(item => <SkillBadge key={item} label={item} />)}</div>
        </section>
      ))}
    </div>
  );
};

export default Skills;