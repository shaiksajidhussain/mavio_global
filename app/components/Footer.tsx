import Link from "next/link";
import { ACCREDITATIONS, NAV_LINKS, SOCIAL_LINKS } from "@/app/lib/content";
import Reveal from "@/app/components/motion/Reveal";

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-navy text-ivory/70">
      <Reveal>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-wrap justify-end gap-4">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/20 text-xs font-semibold text-ivory/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                {social.label.slice(0, 1)}
              </Link>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <h3 className="gold-text text-lg font-bold">Mavio Global</h3>
              <p className="mt-3 text-sm leading-relaxed">
                An international trading house specializing in the import and
                export of agricultural commodities and value-added
                derivatives.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-gold">
                Site
              </h4>
              <ul className="mt-4 space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-gold">
                Certified
              </h4>
              <ul className="mt-4 space-y-2 text-sm">
                {ACCREDITATIONS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-gold/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p>© 2025 Mavio Global Pvt. Ltd. — Reg. Spice Board of India</p>
            <p>Hyderabad</p>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
