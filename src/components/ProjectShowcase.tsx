import React from "react";
import { motion } from "framer-motion";

interface Project {
  id: string;
  title: string;
  description: string;
  backgroundImg: string;
  technologies: string[];
  githubLink?: string;
  demoLink?: string;
}

interface ProjectShowcaseProps {
  projects: Project[];
}

const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projects }) => {
  return (
    <div className="w-full h-screen overflow-x-scroll flex snap-x snap-mandatory scroll-smooth">
      {projects.map((project) => (
        <div
          key={project.id}
          className="snap-start flex-shrink-0 w-full h-screen flex flex-col justify-center items-center text-white relative"
          style={{
            backgroundImage: `url(${project.backgroundImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Contenido animado */}
          <motion.div
            className="pt-20 z-10 text-center px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl max-w-2xl mx-auto">{project.description}</p>

            {/* Tecnologías */}
            <div className="mt-6 flex justify-center gap-3 flex-wrap">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="bg-white/20 px-3 py-1 rounded-full text-sm backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Botones */}
          <div className="mt-10 flex gap-4 z-10">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 text-white px-8 py-3 rounded-md hover:bg-white/40 transition backdrop-blur-sm"
              >
                Ver Código
              </a>
            )}
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-gray-900 px-8 py-3 rounded-md hover:bg-gray-200 transition"
              >
                Ver Demo
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectShowcase;
