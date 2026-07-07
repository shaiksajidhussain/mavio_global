"use client";

import Image from "next/image";
import { motion } from "motion/react";

type Item = { name: string; description: string; image: string };

export default function ProductItemList({ items }: { items: Item[] }) {
  return (
    <div className="mt-16 flex flex-col">
      {items.map((item, index) => {
        const reversed = index % 2 === 1;
        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`grid grid-cols-1 items-center gap-8 border-t border-gold/10 py-12 first:border-t-0 lg:grid-cols-2 lg:gap-16 ${
              reversed ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="relative h-64 overflow-hidden rounded-3xl sm:h-80 lg:h-96">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="relative">
              <span className="gold-text select-none text-7xl font-bold leading-none opacity-30 sm:text-8xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-ivory sm:text-3xl">
                {item.name}
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-slate">
                {item.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
