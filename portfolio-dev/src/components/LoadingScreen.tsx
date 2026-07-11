"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";

const loadingMessages = [
  "Loading Portfolio...",
  "Loading Skills...",
  "Loading Project...",
  "Loading Interface...",
  "Initializing Code District...",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const prefersReducedMotion = useReducedMotionPreference();
  const progress = Math.round(((messageIndex + 1) / loadingMessages.length) * 100);

  useEffect(() => {
    const messageTimer = window.setInterval(() => {
      setMessageIndex((current) => Math.min(current + 1, loadingMessages.length - 1));
    }, 420);

    const completeTimer = window.setTimeout(onComplete, 2600);

    return () => {
      window.clearInterval(messageTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <section className="flex min-h-screen items-center justify-center px-5 py-10">
      <div className="district-shell w-full max-w-2xl p-6 sm:p-8">
        <div className="relative z-10">
          <p className="district-label">System Boot</p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-wide sm:text-5xl">
            Loading
          </h1>

          <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-5">
            <motion.p
              key={loadingMessages[messageIndex]}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              aria-live="polite"
              className="font-display text-2xl font-bold uppercase tracking-wide text-[#68d8d6]"
            >
              {loadingMessages[messageIndex]}
            </motion.p>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-[#f4b860]"
                initial={{ width: "8%" }}
                animate={{ width: `${progress}%` }}
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
              <span>Interface</span>
              <span>{progress}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
