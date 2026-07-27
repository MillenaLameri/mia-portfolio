import { motion } from "motion/react";

export function MiaPortrait() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.88,
        x: -28,
        y: 20,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        delay: 0.3,
        type: "spring",
        stiffness: 100,
        damping: 14,
      }}
      className="mia-popup"
    >
      <motion.div
        animate={{
          y: [0, -6, 0],
          rotate: [0, -0.35, 0],
        }}
        transition={{
          duration: 4.5,
          delay: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "center",
          willChange: "transform",
        }}
      >
        <img
          src="/MiaLight.png"
          alt="Ilustração de Millena Lameri"
          className="mia-theme-image mia-theme-image-light mia-popup-image"
        />

        <img
          src="/MiaDark.png"
          alt=""
          aria-hidden="true"
          className="mia-theme-image mia-theme-image-dark mia-popup-image"
        />
      </motion.div>
    </motion.div>
  );
}
