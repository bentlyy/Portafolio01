import React from "react";
import Section from "../components/Section";
import ProjectShowcase from "../components/ProjectShowcase";

const Home: React.FC = () => {
  const projectsData = [
    {
      id: "proyecto-1",
      title: "E-commerce Platform",
      description: "Plataforma completa de comercio electrónico con panel de administración y pasarela de pagos.",
      backgroundImg: "/assets/proyecto1.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubLink: "https://github.com/tuusuario/proyecto1",
      demoLink: "https://tuproyecto1.com"
    },
    {
      id: "proyecto-2",
      title: "Task Management App",
      description: "Aplicación de gestión de tareas con funciones colaborativas y en tiempo real.",
      backgroundImg: "/assets/proyecto2.jpg",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      githubLink: "https://github.com/tuusuario/proyecto2",
      demoLink: "https://tuproyecto2.com"
    },
    // Agrega más proyectos aquí
  ];

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory">
      <Section
        id="inicio"
        title="Bienvenido a Mi Portafolio"
        description="Desarrollador Full Stack especializado en crear experiencias digitales excepcionales"
        backgroundImg="/assets/hero.jpg"
        buttons={[{ label: "Ver Proyectos", link: "#proyectos" }]}
      />
      
      <section id="proyectos" className="snap-start">
        <div className="h-screen flex items-center justify-center bg-gray-900">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Mis Proyectos</h2>
            <p className="text-xl text-gray-300">Desliza hacia abajo para explorar mis trabajos</p>
          </div>
        </div>
        <ProjectShowcase projects={projectsData} />
      </section>

      <Section
        id="tecnologias"
        title="Tecnologías"
        description="Lenguajes, frameworks y herramientas que utilizo"
        backgroundImg="/assets/tecnologias.jpg"
        buttons={[{ label: "Ver Stack Completo", link: "#stack" }]}
      />
      
      <Section
        id="stack"
        title="Stack Tecnológico"
        description="Mi conjunto de herramientas para desarrollar soluciones eficientes"
        backgroundImg="/assets/stack.jpg"
      />
      
      <Section
        id="sobre-mi"
        title="Sobre Mí"
        description="Apasionado por la tecnología y la creación de soluciones innovadoras"
        backgroundImg="/assets/sobre-mi.jpg"
        buttons={[{ label: "Contactar", link: "#contacto" }]}
      />
      
      <Section
        id="contacto"
        title="Contacto"
        description="¿Tienes un proyecto en mente? Hablemos"
        backgroundImg="/assets/contacto.jpg"
        buttons={[
          { label: "Email", link: "mailto:tuemail@gmail.com" },
          { label: "GitHub", link: "https://github.com/tuusuario" },
          { label: "LinkedIn", link: "https://linkedin.com/in/tuusuario" }
        ]}
      />
    </div>
  );
};

export default Home;