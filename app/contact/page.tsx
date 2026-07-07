import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CONTACT_CHANNELS, SOCIAL_LINKS } from "@/app/lib/content";
import Reveal, { RevealGroup, RevealItem } from "@/app/components/motion/Reveal";
import ContactForm from "@/app/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Mavio Global",
  description:
    "Get in touch with Mavio Global for sourcing, logistics, quality, and partnership inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative h-[46vh] min-h-[20rem] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=1800&auto=format&fit=crop"
          alt="Shipping containers at a global logistics port"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-scrim/95 via-scrim/50 to-scrim/25" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-12 pt-36 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-scrim-gold">
              Let&apos;s start a conversation
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-scrim-foreground sm:text-6xl">
              Get in Touch
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                Direct line
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl">
                Sourcing your next shipment starts with a conversation.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-slate">
                Whether you need a one-time consignment or a long-term supply
                partnership, our team responds to every inquiry within one
                business day.
              </p>

              <div className="mt-10 space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate">
                    Email
                  </p>
                  <Link
                    href="mailto:contact@mavioglobal.com"
                    className="mt-1 block text-lg font-medium text-ivory hover:text-gold"
                  >
                    contact@mavioglobal.com
                  </Link>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate">
                    Headquarters
                  </p>
                  <p className="mt-1 text-lg font-medium text-ivory">
                    Hyderabad, India
                  </p>
                </div>
              </div>

              <div className="mt-10 flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-sm font-semibold text-ivory/70 transition-all hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                  >
                    {social.label.slice(0, 1)}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-gold/10 bg-navy-deep py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Who to reach
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
              Route your inquiry directly
            </h2>
          </Reveal>

          <RevealGroup
            stagger={0.1}
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CONTACT_CHANNELS.map((channel) => (
              <RevealItem key={channel.title}>
                <Link
                  href={`mailto:contact@mavioglobal.com?subject=${encodeURIComponent(
                    channel.subject
                  )}`}
                  className="group flex h-full flex-col rounded-2xl border border-gold/10 bg-navy p-6 transition-colors hover:border-gold/40"
                >
                  <h3 className="text-lg font-semibold text-ivory">
                    {channel.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
                    {channel.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-gold">
                    Email us
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-gold/10">
              <iframe
                title="Mavio Global headquarters map"
                src="https://www.google.com/maps?q=Hyderabad,India&output=embed"
                className="h-96 w-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
