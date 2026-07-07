import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCT_CATEGORIES } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";
import ProductCard from "@/app/components/ProductCard";

export const metadata: Metadata = {
  title: "Products | Mavio Global",
  description:
    "Explore Mavio Global's premium product portfolio — spices, shrimps & prawns, fruits and vegetables, and chemicals, sourced and exported from India.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-36 lg:px-8 lg:pt-44">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Quality assured, globally sourced
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
            Explore Our Premium Product Portfolio
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-gold/10 pt-8">
            {PRODUCT_CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products/${category.slug}`}
                  className="group flex items-center gap-2 text-lg font-medium text-ivory transition-colors hover:text-gold"
                >
                  {category.title}
                  <span className="text-gold transition-transform duration-300 group-hover:translate-x-1">
                    ›
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="border-t border-gold/10 bg-navy-deep py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                Products We Export
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate">
                Mavio Global supplies a wide portfolio of agricultural
                commodities, seafood, and specialty chemicals. Leveraging
                India&apos;s rich agricultural diversity and world-class
                processing infrastructure, our integrated supply chain
                ensures every consignment meets destination regulatory
                standards.
              </p>
            </div>
          </Reveal>

          <RevealGroup
            stagger={0.1}
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PRODUCT_CATEGORIES.map((category) => (
              <RevealItem key={category.slug}>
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

      <section className="border-t border-gold/10 py-16">
        <Reveal>
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ivory sm:text-3xl">
              Sourcing for your next shipment?
            </h2>
            <Link
              href="mailto:contact@mavioglobal.com"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-bright via-gold to-gold-dark px-6 py-3 text-sm font-semibold text-scrim transition-all duration-300 hover:shadow-lg hover:shadow-gold/30"
            >
              Request a Quote
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
