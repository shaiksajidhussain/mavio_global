"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { NAV_LINKS } from "@/app/lib/content";
import ThemeToggle from "@/app/components/ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const heroPages = ["/", "/about", "/contact", "/accreditations"];
  const hasHeroImage =
    heroPages.includes(pathname) || /^\/products\/[^/]+$/.test(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  const solid = scrolled || !hasHeroImage;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        solid
          ? "border-gold/10 bg-navy/90 shadow-lg shadow-black/30 backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3 leading-none">
          <img
            src="https://www.mavioglobal.com/assets/Logo_transpararent-e9i_AFJZ.png"
            alt="Mavio Global Logo"
            className="h-26 w-26 object-contain"
            width={200}
            height={200}
          />
    
        </Link>
  

        <ul
          className={`hidden items-center gap-8 text-sm font-medium md:flex ${
            solid ? "text-ivory/70" : "text-scrim-foreground/80"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                className={`group transition-colors ${
                  solid ? "hover:text-gold" : "hover:text-scrim-gold"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                    solid ? "bg-gold" : "bg-scrim-gold"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/products"
            className="hidden rounded-full bg-gradient-to-r from-gold-bright via-gold to-gold-dark px-5 py-2.5 text-sm font-semibold text-scrim transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 sm:inline-flex"
          >
            Catalogue
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-2 md:hidden"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="h-0.5 w-7 bg-gold"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="h-0.5 w-7 bg-gold"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="h-0.5 w-7 bg-gold"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold/10 bg-navy md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4 text-sm font-medium text-ivory/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
