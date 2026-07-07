"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const PANELS = [
  {
    title: "Catalogue",
    href: "/products",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Heritage",
    href: "#about",
    image:
      "https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "People",
    href: "#why-choose-us",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function Hero() {
  return (
    <section className="relative grid h-screen grid-cols-1 sm:grid-cols-3">
      {PANELS.map((panel, index) => (
        <motion.div
          key={panel.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="group relative h-full overflow-hidden"
        >
          <Image
            src={panel.image}
            alt={panel.title}
            fill
            priority={index === 1}
            sizes="(min-width: 640px) 34vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scrim/90 via-scrim/25 to-scrim/10" />
          <Link
            href={panel.href}
            className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10"
          >
            <h3 className="text-2xl font-semibold text-scrim-foreground sm:text-3xl">
              {panel.title}
            </h3>
            <span className="mt-2 text-xs uppercase tracking-[0.2em] text-scrim-foreground/60">
              Click to Explore More
            </span>
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
