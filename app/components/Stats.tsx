import Counter from "@/app/components/motion/Counter";
import { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";

const STATS = [
  { value: 10, suffix: "+", label: "Countries served" },
  { value: 4, suffix: "", label: "Product categories" },
  { value: 100, suffix: "%", label: "Traceable sourcing" },
  { value: 24, suffix: "/7", label: "Logistics tracking" },
];

export default function Stats() {
  return (
    <section className="border-b border-gold/10 bg-navy">
      <RevealGroup
        stagger={0.12}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-16 sm:grid-cols-4 lg:px-8"
      >
        {STATS.map((stat, index) => (
          <RevealItem
            key={stat.label}
            className={`text-center sm:text-left ${
              index > 0 ? "sm:border-l sm:border-gold/10 sm:pl-8" : ""
            }`}
          >
            <div className="gold-text text-4xl font-bold tracking-tight sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-sm text-slate">{stat.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
