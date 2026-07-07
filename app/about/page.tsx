import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ABOUT_IMPACT_STATS, ABOUT_PARAGRAPHS } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";
import Counter from "@/app/components/motion/Counter";
import ScrollCue from "@/app/components/ScrollCue";
import ScrollImageReveal from "@/app/components/motion/ScrollImageReveal";

export const metadata: Metadata = {
  title: "About | Mavio Global",
  description:
    "Mavio Global's global footprint and legacy — an international trading house connecting trusted farming communities with global markets.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[22rem] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1800&auto=format&fit=crop"
          alt="Earth at night from space, showing illuminated global trade hubs"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-scrim/95 via-scrim/55 to-scrim/30" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 pt-36 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-scrim-gold">
              Connecting borders, building trust
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-scrim-foreground sm:text-5xl">
              Our Global Footprint &amp; Legacy
            </h1>
          </Reveal>
        </div>
        <ScrollCue />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            About Us
          </p>
          <p className="mt-4 max-w-3xl text-xl leading-relaxed text-ivory sm:text-2xl">
            Connecting trusted farming communities with global markets means
            we are more than an agricultural commodity trader — we partner
            with you to solve your toughest procurement challenges &amp; help
            you deliver uncompromised quality from farm to destination.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-gold/10 bg-navy-deep py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative h-80 overflow-hidden rounded-3xl border border-gold/10 lg:sticky lg:top-28 lg:h-[32rem]">
                <ScrollImageReveal
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1400&auto=format&fit=crop"
                  alt="Farm sourcing — wheat field partnership"
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-scrim/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="rounded-full border border-gold/30 bg-scrim/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-scrim-gold backdrop-blur">
                    Farm Sourcing
                  </span>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <h2 className="text-2xl font-semibold tracking-tight text-ivory sm:text-3xl">
                  Delivering Agricultural Excellence on a Global Scale
                </h2>
              </Reveal>

              <div className="mt-6 space-y-6">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
                    <p className="text-base leading-relaxed text-slate">
                      {paragraph}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <RevealGroup
          stagger={0.1}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {ABOUT_IMPACT_STATS.map((stat) => (
            <RevealItem key={stat.index}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                {stat.index} / Impact
              </p>
              <div className="gold-text mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm text-slate">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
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
