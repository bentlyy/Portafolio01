import React from "react";
import { motion } from "framer-motion";
import { useInViewAnimation } from "../hooks/useInViewAnimation";

interface ButtonProps {
  label: string;
  link?: string;
}

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  backgroundImg: string;
  buttons?: ButtonProps[];
}

const variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const Section: React.FC<SectionProps> = ({
  id,
  title,
  description,
  backgroundImg,
  buttons
}) => {
  const { ref, controls } = useInViewAnimation();

  return (
    <section
      id={id}
      className="section h-screen w-full snap-start flex flex-col justify-between items-center text-center text-white relative"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Contenido animado */}
      <motion.div
        ref={ref}
        className="pt-20 z-10 px-6"
        initial="hidden"
        animate={controls}
        variants={variants}
      >
        <h1 className="text-5xl font-bold">{title}</h1>
        {description && <p className="mt-2 text-lg max-w-2xl mx-auto">{description}</p>}
      </motion.div>

      {/* Botones opcionales */}
      {buttons && (
        <div className="mb-20 flex gap-4 z-10 flex-wrap justify-center">
          {buttons.map((btn, index) => (
            <a
              key={index}
              href={btn.link || "#"}
              className="bg-black/70 text-white px-8 py-2 rounded-md hover:bg-black transition"
            >
              {btn.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export default Section;
