import { useRef, useState } from "react";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import cttiAppImg from "../assets/projects/cttiAppPic.jpg";
import githubAppImg from "../assets/projects/githubPic.jpg";
import chatAppImg from "../assets/projects/chatAppPic.png";

const projects = [
  {
    id: 1,
    title: "Github Application",
    description:
      "A full-featured GitHub-like platform built using the MERN stack — enabling users to manage repositories, follow developers, and explore collaborative coding.",
    image: githubAppImg,
    tags: ["React", "TailwindCSS", "Express.js"],
    githubUrl: "https://github.com/BharathiKannanBabu/mern-github-app",
  },
  {
    id: 2,
    title: "Item Store Application",
    description:
      "An interactive item management system using the MERN stack — supporting CRUD operations, search functionality, and a responsive design for smooth user experience.",
    image: cttiAppImg,
    tags: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/BharathiKannanBabu/CTTI-Items-stroe",
  },
  {
    id: 3,
    title: "Chat Application",
    description:
      "A modern chat application developed with the MERN stack and Socket.io, providing real-time messaging, user authentication, and sleek UI similar to WhatsApp.",
    image: chatAppImg,
    tags: ["React", "Node.js", "Socket.io"],
    demoUrl: "https://blink-chat-dn1e.onrender.com/",
    githubUrl: "https://github.com/BharathiKannanBabu/blink_chat",
  },
];

/**
 * Interactive Liquid Glass project card with subtle 3D perspective tilt.
 */
const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 4.5,
      rotateY: x * 4.5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
      className="group liquid-glass-card rounded-3xl overflow-hidden flex flex-col justify-between text-left will-change-transform"
    >
      <div>
        {/* Preview Image */}
        <div className="relative h-52 overflow-hidden bg-secondary">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 opacity-85 group-hover:opacity-65 transition-opacity duration-300 pointer-events-none"
            style={{ background: "var(--image-overlay)" }}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full liquid-glass-pill text-primary"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-xl font-bold text-heading mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-btn-glass px-4 py-2 text-xs sm:text-sm flex-1 justify-center"
        >
          <Github className="h-4 w-4" />
          <span>GitHub</span>
        </a>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn-primary px-4 py-2 text-xs sm:text-sm flex-1 justify-center"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </motion.article>
  );
};

/**
 * Apple Liquid Glass Projects showcase section.
 */
const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-badge">Selected Work</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-heading">
            Featured <span className="liquid-text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto text-sm sm:text-base">
            Here are some of my recent projects. Each project was carefully
            crafted with attention to detail, performance, and user experience.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="text-center mt-12"
        >
          <a
            className="liquid-btn-primary"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/BharathiKannanBabu"
          >
            <span>Check My Github</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
