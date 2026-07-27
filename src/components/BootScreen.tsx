import { useEffect, useState } from "react";
import { motion } from "motion/react";

type BootScreenProps = {
  onComplete: () => void;
};

const bootMessages = [
  "Inicializando MIA.dev...",
  "Carregando perfil profissional...",
  "Montando projetos...",
  "Conectando tecnologias...",
  "Sistema pronto.",
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const messageInterval = window.setInterval(() => {
      setMessageIndex((currentIndex) =>
        Math.min(currentIndex + 1, bootMessages.length - 1),
      );
    }, 720);

    const completeTimeout = window.setTimeout(
      onComplete,
      prefersReducedMotion ? 700 : 4200,
    );

    return () => {
      window.clearInterval(messageInterval);
      window.clearTimeout(completeTimeout);

      document.body.style.overflow = originalOverflow;
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        scale: 1.015,
        filter: "brightness(1.6)",
      }}
      transition={{
        duration: 0.55,
        ease: [0.4, 0, 0.2, 1],
      }}
      className="xp-boot-screen"
    >
      <div className="xp-boot-glow" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.65,
          delay: 0.25,
        }}
        className="xp-boot-content"
      >
        <div className="xp-boot-brand">
          <span className="xp-boot-brand-main">MIA</span>

          <span className="xp-boot-brand-system">.Dev</span>
        </div>

        <p className="xp-boot-edition">PORTFOLIO</p>

        <div className="xp-loader" aria-label="Carregando portfólio">
          <div className="xp-loader-blocks">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="xp-boot-status">
          <span className="xp-boot-status-dot" />

          <motion.span
            key={messageIndex}
            initial={{
              opacity: 0,
              y: 4,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.22,
            }}
          >
            {bootMessages[messageIndex]}
          </motion.span>
        </div>
      </motion.div>

      <div className="xp-boot-footer">
        <span>© 2026 MILLENA LAMERI</span>

        <span>FULL STACK &amp; MOBILE DEVELOPER</span>
      </div>
    </motion.div>
  );
}
