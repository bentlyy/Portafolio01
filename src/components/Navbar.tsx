import React from "react";

const Navbar = () => {
  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-center gap-6 py-4 bg-black/50 text-white z-50">
      <button onClick={() => handleScroll("home")}>Inicio</button>
      <button onClick={() => handleScroll("about")}>Sobre mí</button>
      <button onClick={() => handleScroll("projects")}>Proyectos</button>
      <button onClick={() => handleScroll("contact")}>Contacto</button>
    </nav>
  );
};

export default Navbar;
