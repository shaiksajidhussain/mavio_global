import { TRUST_POINTS } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";

const ICONS = [
  (
    <path
      key="trust"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"
    />
  ),
  (
    <path
      key="support"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 12a4 4 0 118 0 4 4 0 01-8 0zM3 20c0-3 2.5-5 5-5M21 20c0-3-2.5-5-5-5"
    />
  ),
  (
    <path
      key="path"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 19L10 5l4 8 3-5 3 11M4 19h16"
    />
  ),
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-navy py-24 text-ivory"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-gold/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Partnership, Reliability, & Innovation
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
            You Can Count On
          </h2>
        </Reveal>

        <RevealGroup
          stagger={0.12}
          className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3"
        >
          {TRUST_POINTS.map((point, index) => (
            <RevealItem key={point.title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  className="h-5 w-5"
                >
                  {ICONS[index]}
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gold">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {point.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
