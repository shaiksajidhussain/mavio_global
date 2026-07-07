"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

type ScrollImageRevealProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
};

export default function ScrollImageReveal({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: ScrollImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.35"],
  });

  const clipBottom = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const clipPath = useTransform(
    clipBottom,
    (value) => `inset(0% 0% ${value}% 0%)`
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ clipPath }} className="absolute inset-0">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </motion.div>
      </motion.div>
    </div>
  );
}
