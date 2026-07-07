"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { VALUE_CHAIN } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";

function ScrubbedSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      VALUE_CHAIN.length - 1,
      Math.floor(latest * VALUE_CHAIN.length)
    );
    setActive(idx);
  });

  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const step = VALUE_CHAIN[active];

  return (
    <div
      ref={containerRef}
      className="relative hidden lg:block"
      style={{ height: `${VALUE_CHAIN.length * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[auto_1fr_1.1fr] items-center gap-12 px-6 lg:px-8">
          <div className="relative flex flex-col justify-center gap-10 py-4">
            <div className="absolute left-[7px] top-0 h-full w-px bg-gold/15" />
            <motion.div
              className="absolute left-[7px] top-0 w-px origin-top bg-gold"
              style={{ height: railHeight }}
            />
            {VALUE_CHAIN.map((item, index) => (
              <div key={item.title} className="relative flex items-center gap-4">
                <span
                  className={`relative z-10 h-4 w-4 shrink-0 rounded-full border-2 transition-colors duration-300 ${
                    index <= active
                      ? "border-gold bg-gold"
                      : "border-gold/30 bg-navy"
                  }`}
                />
                <span
                  className={`hidden whitespace-nowrap text-sm font-medium transition-colors duration-300 xl:inline ${
                    index === active ? "text-gold" : "text-slate"
                  }`}
                >
                  {item.title}
                </span>
              </div>
            ))}
          </div>

          <div className="relative h-[26rem] overflow-hidden rounded-3xl border border-gold/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-scrim/70 via-scrim/10 to-transparent" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="gold-text text-6xl font-bold">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-3xl font-semibold text-ivory">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate">
                  {step.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ValueChain() {
  return (
    <section className="relative bg-navy">
      <div className="mx-auto max-w-7xl px-6 pt-24 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
              Our Value Chain:{" "}
              <span className="gold-text">Farm to Global Delivery</span>
            </h2>
          </div>
        </Reveal>
      </div>

      <ScrubbedSequence />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-14 lg:hidden">
        <RevealGroup
          stagger={0.12}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2"
        >
          {VALUE_CHAIN.map((step, index) => (
            <RevealItem key={step.title}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                <div className="relative h-48 overflow-hidden rounded-2xl border border-gold/10">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-scrim/40 to-transparent" />
                </div>
                <span className="relative z-10 mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-gold-bright to-gold-dark text-sm font-bold text-scrim ring-4 ring-navy">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {step.description}
                </p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
