import Reveal from "@/app/components/motion/Reveal";
import ScrollImageReveal from "@/app/components/motion/ScrollImageReveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              About Mavio Global
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-xl leading-relaxed text-ivory sm:text-2xl">
              Mavio Global, headquartered in Hyderabad, is an international
              trading house specializing in the import and export of
              agricultural commodities and value-added derivatives.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-base leading-relaxed text-slate">
              The company serves as a global sourcing and supply partner,
              connecting international buyers, suppliers, and logistics
              collaborators through a reliable and efficient trade network.
              With a strong focus on expanding its presence beyond India,
              Mavio Global is committed to building trusted long-term
              relationships and delivering consistent value across global
              markets. Through its growing international footprint, the
              company continues to adapt to evolving trade requirements
              while maintaining a commitment to transparency, reliability,
              and operational excellence.
            </p>
          </Reveal>
        </div>

        <div className="relative h-80 overflow-hidden rounded-3xl border border-gold/20 sm:h-[26rem]">
          <ScrollImageReveal
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1400&auto=format&fit=crop"
            alt="Earth at night from space, showing illuminated global trade hubs"
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-scrim/60 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/10" />
        </div>
      </div>
    </section>
  );
}
