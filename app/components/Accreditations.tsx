import Link from "next/link";
import { ACCREDITATIONS } from "@/app/lib/content";
import Reveal from "@/app/components/motion/Reveal";

export default function Accreditations() {
  const loop = [...ACCREDITATIONS, ...ACCREDITATIONS];

  return (
    <section id="accreditations" className="border-y border-gold/10 bg-navy py-16">
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
          {loop.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="text-lg font-medium text-slate"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <Reveal>
        <div
          id="contact"
          className="mx-auto mt-16 max-w-3xl px-6 text-center lg:px-8"
        >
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
  );
}
