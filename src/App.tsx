import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Section from "./components/Section";

const sections = [
  {
    id: "home",
    title: "Bienvenido",
    description: "Descubre mi portfolio",
    backgroundImg: "/src/assets/fondo00.jpg", // Ruta corregida
    buttons: [{ label: "Ver más", link: "#about" }]
  },
  {
    id: "about",
    title: "Sobre mí",
    description: "Soy desarrollador full stack",
    backgroundImg: "/src/assets/fondo00.jpg", // Ruta corregida
    buttons: [{ label: "Proyectos", link: "#projects" }]
  },
  {
    id: "projects",
    title: "Proyectos",
    description: "Estos son mis trabajos",
    backgroundImg: "/src/assets/fondo00.jpg", // Ruta corregida
    buttons: [{ label: "Contacto", link: "#contact" }]
  },
  {
    id: "contact",
    title: "Contacto",
    description: "¡Hablemos!",
    backgroundImg: "/src/assets/fondo00.jpg" // Ruta corregida
  }
];

const App = () => {
  return (
    <div className="app-container">
  <Navbar />
  {sections.map((section) => (
    <Section key={section.id} {...section} />
  ))}
</div>
  );
};

export default App;
