import { Project } from "../components/ProjectCard/ProjectCard";

export const projects: Project[] = [
  // {
  //   id: "p5",
  //   title: "New Project Template",
  //   description: "A description of the project.",
  //   tech: ["React", "Node.js", "Express"],
  //   image: "https://example.com/image.jpg", // Optional
  //   liveUrl: "https://example.com/live", // Optional
  //   repoUrl: "https://github.com/your-username/repo" // Optional
  // },
  {
    id: "p1",
    title: "NexusChat",
    description: "⚡ A blazing-fast real-time chat app with authentication, file sharing, and online presence tracking.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "WebSocket"],
    liveUrl: "https://example.com/chat",
    repoUrl: "https://github.com/MananshSinghshekhawat/chatbot"
  },
  {
    id: "p2",
    title: "IPO Admin Dashboard",
    description: "📊 A powerful admin dashboard with advanced data visualization, secure forms, and real-time validation.",
    tech: ["React", "React Hook Form", "Yup", "Django REST"],
    repoUrl: "https://github.com/MananshSinghshekhawat/IPO-Web-App-Development"
  },
  {
    id: "p3",
    title: "ML-TASK",
    description: "🤖 An ML-powered engine to analyze company data and predict insights like profit, loss, and performance trends.",
    tech: ["React", "Vite", "Tailwind", "Framer Motion"],
    liveUrl: "https://github.com/MananshSinghshekhawat/ML-Task"
  },
  {
    id: "p4",
    title: "C++ Games",
    description: "🎮 A collection of advanced games built with C++ and graphics.h, showcasing low-level programming power.",
    tech: ["C++", "graphics.h"],
    repoUrl: "https://github.com/MananshSinghshekhawat/c-projects"
  },
];
