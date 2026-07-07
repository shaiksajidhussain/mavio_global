"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

type ProductCardProps = {
  title: string;
  image: string;
  href: string;
  className?: string;
};

export default function ProductCard({
  title,
  image,
  href,
  className = "",
}: ProductCardProps) {
  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className={`group relative overflow-hidden rounded-2xl border border-gold/10 ${className}`}
    >
      <Link href={href} className="absolute inset-0 z-10" aria-label={title} />
      <motion.div
        variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-xl font-semibold text-scrim-foreground">{title}</h3>
        <motion.span
          variants={{
            rest: { opacity: 0, y: 8 },
            hover: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.25 }}
          className="mt-1 flex items-center gap-1 text-sm text-scrim-gold"
        >
          Explore category
          <span aria-hidden="true">→</span>
        </motion.span>
      </div>
      <motion.div
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-gold"
      />
    </motion.div>
  );
}
