import { motion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

type WindowRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
} & Omit<HTMLMotionProps<"div">, "children" | "className">;

export function WindowReveal({
  children,
  className = "",
  delay = 0,
  ...props
}: WindowRevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 28,
        scale: 0.965,
        scaleY: 0.9,
        filter: "blur(4px) brightness(1.25)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        scaleY: 1,
        filter: "blur(0px) brightness(1)",
      }}
      viewport={{
        once: true,
        amount: 0.08,
      }}
      transition={{
        opacity: {
          duration: 0.35,
          delay,
        },
        filter: {
          duration: 0.45,
          delay,
        },
        y: {
          type: "spring",
          stiffness: 115,
          damping: 17,
          delay,
        },
        scale: {
          type: "spring",
          stiffness: 115,
          damping: 17,
          delay,
        },
        scaleY: {
          type: "spring",
          stiffness: 125,
          damping: 18,
          delay,
        },
      }}
      style={{
        transformOrigin: "top center",
        willChange: "transform, opacity, filter",
      }}
      className={`window-reveal ${className}`}
      {...props}
    >
      <span aria-hidden="true" className="window-reveal-flash" />

      {children}
    </motion.div>
  );
}
