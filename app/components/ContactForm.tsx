"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

function FloatingField({
  label,
  name,
  type = "text",
  as = "input",
}: {
  label: string;
  name: string;
  type?: string;
  as?: "input" | "textarea";
}) {
  const Tag = as;
  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        type={as === "input" ? type : undefined}
        required
        placeholder=" "
        rows={as === "textarea" ? 4 : undefined}
        className="peer w-full resize-none rounded-xl border border-gold/20 bg-navy px-4 pb-2.5 pt-6 text-ivory placeholder-transparent outline-none transition-colors focus:border-gold"
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-4 text-sm text-slate transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.2 });

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="submit"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-bright via-gold to-gold-dark px-8 py-4 text-base font-semibold text-scrim transition-shadow duration-300 hover:shadow-xl hover:shadow-gold/30 sm:w-auto"
    >
      {children}
    </motion.button>
  );
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-gold/20 bg-navy-deep p-12 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-7 w-7"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-5 text-xl font-semibold text-ivory">Message received</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate">
          Thank you for reaching out. Our team will get back to you within one
          business day.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-gold/20 bg-navy-deep p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FloatingField label="Full name" name="name" />
        <FloatingField label="Email address" name="email" type="email" />
        <FloatingField label="Company" name="company" />
        <FloatingField label="Country" name="country" />
      </div>

      <div className="mt-5">
        <label
          htmlFor="interest"
          className="mb-2 block text-xs uppercase tracking-wide text-slate"
        >
          Product interest
        </label>
        <select
          id="interest"
          name="interest"
          defaultValue=""
          required
          className="w-full rounded-xl border border-gold/20 bg-navy px-4 py-3 text-ivory outline-none transition-colors focus:border-gold"
        >
          <option value="" disabled>
            Select a category
          </option>
          <option>Spices</option>
          <option>Shrimps &amp; Prawns</option>
          <option>Fruits and Vegetables</option>
          <option>Chemicals</option>
          <option>Other</option>
        </select>
      </div>

      <div className="mt-5">
        <FloatingField label="Message" name="message" as="textarea" />
      </div>

      <div className="mt-6 flex justify-end">
        <MagneticButton>
          Send message
          <span aria-hidden="true">→</span>
        </MagneticButton>
      </div>
    </form>
  );
}
