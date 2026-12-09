"use client";

import { motion, useReducedMotion } from "framer-motion";

type HeroBlobProps = {
  className?: string;
  rotate?: number;
};

export default function HeroBlob({
  className = "",
  rotate = 0,
}: HeroBlobProps) {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute z-0 ${className}`}
      initial={reduce ? false : { scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <g transform={`rotate(${rotate} 300 300)`}>
        <path
          fill="#F7BF36"
          d="M 304 18 C 409 5 505 48 552 127 C 600 207 592 313 548 397 C 504 481 424 545 330 564 C 236 583 138 548 84 477 C 30 406 22 304 60 220 C 98 136 190 34 304 18 Z"
        />
      </g>
    </motion.svg>
  );
}
