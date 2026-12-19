import type { ReactNode } from "react";
import { motion } from "framer-motion";

type HeroAccentProps = {
  children?: ReactNode;
};

export const HeroAccent = ({ children }: HeroAccentProps) => (
  <span className="hero__accent">
    {children}
    <motion.svg
      className="hero__underline"
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      initial={{ clipPath: "inset(-50% 100% -50% -2%)" }}
      animate={{ clipPath: "inset(-50% -2% -50% -2%)" }}
      transition={{ duration: 0.7, delay: 0.7, ease: "easeOut" }}
    >
      <path
        d="M2 14 C 40 6, 90 2, 130 4 C 165 6, 188 11, 198 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </motion.svg>
  </span>
);