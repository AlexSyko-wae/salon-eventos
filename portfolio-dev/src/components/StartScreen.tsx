"use client";

import { motion } from "framer-motion";
import { portfolioConfig } from "@/data/profile";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  return (
    <section className="relative flex min-h-screen items-center justify-center px-5 py-10">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="city-skyline">
          {Array.from({ length: 22 }, (_, index) => (
            <span key={index} className="city-building" />
          ))}
        </div>
        <div className="street-grid" />
      </div>

      <div className="district-shell relative z-10 w-full max-w-5xl p-6 text-center sm:p-10 lg:p-14">
        <motion.div
          className="relative z-10"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="district-label">{portfolioConfig.conceptName}</p>
          <h1 className="mt-6 text-5xl font-black uppercase tracking-[0.03em] sm:text-7xl lg:text-8xl">
            {portfolioConfig.ownerName}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base font-bold uppercase tracking-[0.28em] text-[#68d8d6] sm:text-xl">
            {portfolioConfig.role}
          </p>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Urban web portfolio experience. Original interface, lightweight transitions and a 2D map built to present real development work.
          </p>

          <motion.button
            type="button"
            onClick={onStart}
            className="signal-button mt-10 min-w-52 px-10 py-4 text-lg"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            animate={prefersReducedMotion ? undefined : {
              boxShadow: [
                "0 0 24px rgba(244, 184, 96, 0.24)",
                "0 0 48px rgba(244, 184, 96, 0.42)",
                "0 0 24px rgba(244, 184, 96, 0.24)",
              ],
            }}
            transition={prefersReducedMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            Start
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
