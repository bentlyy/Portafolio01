import { useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export const useInViewAnimation = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  if (inView) {
    controls.start("visible");
  }

  return { ref, controls };
};
