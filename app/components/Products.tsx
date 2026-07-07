"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { PRODUCT_CATEGORIES } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";
import ProductCard from "@/app/components/ProductCard";

function HorizontalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    function measure() {
      if (rowRef.current) {
        setDistance(Math.max(0, rowRef.current.scrollWidth - window.innerWidth));
      }
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <div
      ref={containerRef}
      className="relative hidden lg:block"
      style={{ height: "280vh" }}
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          ref={rowRef}
          style={{ x }}
          className="flex gap-8 pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <ProductCard
              key={category.title}
              title={category.title}
              image={category.image}
              href={`/products/${category.slug}`}
              className="h-[28rem] w-[26rem] shrink-0"
            />
          ))}
          <div className="w-6 shrink-0" aria-hidden />
        </motion.div>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative">
      <div className="mx-auto max-w-7xl px-6 pt-24 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                What we trade
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Our Product Categories
              </h2>
              <p className="mt-4 text-base text-slate">
                From farm clusters across India to processors and retailers
                in 10+ countries.
              </p>
            </div>
            <Link
              href="/products"
              className="group text-sm font-semibold text-gold hover:text-gold-bright"
            >
              View all products{" "}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>

      <HorizontalGallery />
      <div className="hidden h-16 lg:block" aria-hidden />

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-14 lg:hidden">
        <RevealGroup
          stagger={0.1}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <RevealItem key={category.title}>
              <ProductCard
                title={category.title}
                image={category.image}
                href={`/products/${category.slug}`}
                className="h-80"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
