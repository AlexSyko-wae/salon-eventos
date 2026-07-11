"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import StartScreen from "@/components/StartScreen";
import LoadingScreen from "@/components/LoadingScreen";
import InteractiveMap from "@/components/InteractiveMap";
import NavigationMenu from "@/components/NavigationMenu";
import SectionTransition from "@/components/SectionTransition";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import type { PortfolioView } from "@/types/portfolio";
import { isSectionView } from "@/utils/navigation";

export default function PortfolioExperience() {
  const [view, setView] = useState<PortfolioView>("start");
  const prefersReducedMotion = useReducedMotionPreference();
  const transition = prefersReducedMotion ? { duration: 0 } : undefined;

  return (
    <main id="main-content" className="min-h-screen overflow-hidden text-white">
      {view !== "start" && view !== "loading" && (
        <NavigationMenu currentView={view} onNavigate={setView} />
      )}

      <AnimatePresence mode="wait" initial={false}>
        {view === "start" && (
          <motion.div
            key="start"
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04, filter: "blur(8px)" }}
            transition={transition || { duration: 0.45, ease: "easeOut" }}
          >
            <StartScreen onStart={() => setView("loading")} />
          </motion.div>
        )}

        {view === "loading" && (
          <motion.div
            key="loading"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={transition || { duration: 0.35, ease: "easeOut" }}
          >
            <LoadingScreen onComplete={() => setView("map")} />
          </motion.div>
        )}

        {view === "map" && (
          <motion.div
            key="map"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={transition || { duration: 0.55, ease: "easeOut" }}
          >
            <InteractiveMap onSelect={(nextView) => setView(nextView)} />
          </motion.div>
        )}

        {isSectionView(view) && (
          <motion.div
            key={view}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition || { duration: 0.25, ease: "easeOut" }}
          >
            <SectionTransition view={view} onBack={() => setView("map")} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
