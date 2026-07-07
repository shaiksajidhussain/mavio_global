import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ACCREDITATION_DETAILS, ACCREDITATION_STATS } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";
import Counter from "@/app/components/motion/Counter";
import ScrollCue from "@/app/components/ScrollCue";
import AccreditationBadge from "@/app/components/AccreditationBadge";

export const metadata: Metadata = {
  title: "Accreditations | Mavio Global",
  description:
    "Mavio Global's certifications and accreditations — Spice Board of India, FSSAI, IEC, GST, APEDA, and MPEDA — backing every consignment we export.",
};

export default function AccreditationsPage() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[22rem] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1800&auto=format&fit=crop"
          alt="Signing an official document"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-scrim/95 via-scrim/55 to-scrim/30" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 pt-36 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-scrim-gold">
              Compliance without compromise
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-scrim-foreground sm:text-5xl">
              Certified Standards You Can Depend On
            </h1>
          </Reveal>
        </div>
        <ScrollCue />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate">
              Certifications &amp; Accreditations
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate">
              Every consignment Mavio Global ships is backed by a compliance
              framework that meets the regulatory requirements of importing
              countries across the EU, USA, Middle East, and Southeast Asia.
            </p>
          </div>
        </Reveal>

        <RevealGroup
          stagger={0.12}
          className="mt-12 grid grid-cols-1 gap-8 border-t border-gold/10 pt-10 sm:grid-cols-3"
        >
          {ACCREDITATION_STATS.map((stat, index) => (
            <RevealItem
              key={stat.label}
              className={index > 0 ? "sm:border-l sm:border-gold/10 sm:pl-8" : ""}
            >
              <div className="gold-text text-4xl font-bold tracking-tight sm:text-5xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm text-slate">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="border-t border-gold/10 bg-navy-deep py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealGroup stagger={0.1} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ACCREDITATION_DETAILS.map((item) => (
              <RevealItem key={item.code}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/15 bg-navy p-7 ring-1 ring-inset ring-gold/5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-2xl hover:shadow-gold/10">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute right-[-30px] top-[20px] w-[110px] rotate-45 bg-gradient-to-r from-gold-bright to-gold-dark py-1 shadow-sm"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mx-auto h-3.5 w-3.5 text-scrim"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  <div className="flex items-start gap-4">
                    <AccreditationBadge code={item.code} />
                    <div>
                      <h3 className="text-lg font-semibold text-ivory">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-gold">{item.subtitle}</p>
                    </div>
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-relaxed text-slate">
                    {item.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gold/10 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate">
                        Issuing Body
                      </p>
                      <p className="mt-1 text-sm text-ivory">
                        {item.issuingBody}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate">
                        Scope
                      </p>
                      <p className="mt-1 text-sm text-ivory">{item.scope}</p>
                    </div>
                  </div>
                </div>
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
