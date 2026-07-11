"use client";

import { motion } from "framer-motion";
import BackToMapButton from "@/components/BackToMapButton";
import { mapMarkers } from "@/data/map";
import AboutSection from "@/sections/AboutSection";
import ContactSection from "@/sections/ContactSection";
import FeaturedProject from "@/sections/FeaturedProject";
import SkillsSection from "@/sections/SkillsSection";
import type { PortfolioView } from "@/types/portfolio";

interface SectionTransitionProps {
  view: Exclude<PortfolioView, "start" | "loading" | "map">;
  onBack: () => void;
}

const phaseLabels: Record<Exclude<PortfolioView, "start" | "loading" | "map">, string> = {
  about: "FASE 5",
  skills: "FASE 6",
  project: "FASE 7",
  contact: "FASE 8",
};

export default function SectionTransition({ view, onBack }: SectionTransitionProps) {
  const marker = mapMarkers.find((item) => item.id === view);

  return (
    <section className="min-h-screen px-5 pb-10 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-5xl flex-col justify-center">
        <motion.div
          className="district-shell p-6 sm:p-8 lg:p-10"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.42, ease: "easeOut" }}
        >
          <div className="relative z-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="district-label">{phaseLabels[view]}</p>
                <h1 className="mt-4 text-4xl font-black uppercase tracking-wide sm:text-6xl">
                  {marker?.district}
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                  {marker?.description}
                </p>
              </div>
              <BackToMapButton onClick={onBack} />
            </div>

            {view === "about" ? (
              <AboutSection />
            ) : view === "skills" ? (
              <SkillsSection />
            ) : view === "project" ? (
              <FeaturedProject />
            ) : view === "contact" ? (
              <ContactSection />
            ) : (
              <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-5">
                <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#68d8d6]">
                  Section route connected
                </p>
                <p className="mt-3 text-slate-400">
                  Esta seccion ya esta conectada al mapa. En una fase siguiente se reemplaza este placeholder por contenido real.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
