"use client";

import { motion } from "motion/react";

export default function AccreditationBadge({ code }: { code: string }) {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <motion.div
        className="absolute inset-0 rounded-full border border-dashed border-gold/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold-bright to-gold-dark text-[0.65rem] font-bold leading-none text-scrim shadow-inner">
        {code}
      </div>
    </div>
  );
}
