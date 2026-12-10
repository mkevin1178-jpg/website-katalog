"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";

export type DecorItem = {
  src: string;
  alt: string;
  position: string;
  tilt: string;
  duration: string;
  delay: string;
  size?: string;
};

interface FloatingFoodDecorProps {
  items: DecorItem[];
  className?: string;
}

export default function FloatingFoodDecor({
  items,
  className = "",
}: FloatingFoodDecorProps) {
  const shouldReduce = useReducedMotion();

  return (
    <>
      {items.map((item, index) => (
        <div
          key={`${item.src}-${index}`}
          aria-hidden="true"
          className={`floating-decor pointer-events-none absolute z-10 ${item.position} ${item.size || "w-16 md:w-24"} ${className}`}
          style={{
            animationDuration: shouldReduce ? "0s" : item.duration,
            animationDelay: shouldReduce ? "0s" : item.delay,
          }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            width={300}
            height={300}
            sizes="120px"
            className={`h-auto w-full object-contain drop-shadow-md ${item.tilt}`}
          />
        </div>
      ))}
    </>
  );
}
