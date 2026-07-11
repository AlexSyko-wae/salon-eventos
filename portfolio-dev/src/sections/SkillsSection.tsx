"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import type { SkillLevel } from "@/types/portfolio";

const levelMeta: Record<SkillLevel, { width: string; label: string; className: string }> = {
  Basic: {
    width: "35%",
    label: "Basic",
    className: "bg-slate-400",
  },
  Learning: {
    width: "50%",
    label: "Learning",
    className: "bg-[#c75f5f]",
  },
  Intermediate: {
    width: "68%",
    label: "Intermediate",
    className: "bg-[#68d8d6]",
  },
  "Practical Experience": {
    width: "82%",
    label: "Practical Experience",
    className: "bg-[#f4b860]",
  },
};

export default function SkillsSection() {
  return (
    <div className="mt-8 space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        {["Frontend", "Backend", "Databases", "Security"].map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Track</p>
            <p className="mt-2 font-display text-2xl font-black uppercase tracking-wide text-white">{item}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {skillCategories.map((category, categoryIndex) => (
          <motion.section
            key={category.title}
            className="rounded-3xl border border-white/10 bg-black/25 p-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: categoryIndex * 0.07, ease: "easeOut" }}
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="district-label">Skill Group</p>
                <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-wide">
                  {category.title}
                </h2>
              </div>
              <span className="w-fit rounded-full border border-[#68d8d6]/30 bg-[#68d8d6]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#68d8d6]">
                {category.skills.length} skills
              </span>
            </div>

            <p className="mt-4 leading-7 text-slate-400">{category.description}</p>

            <div className="mt-6 space-y-4">
              {category.skills.map((skill, skillIndex) => {
                const meta = levelMeta[skill.level];
                return (
                  <div key={skill.name} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                        {skill.name}
                      </p>
                      <span className="text-right text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                        {meta.label}
                      </span>
                    </div>

                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                      <motion.div
                        className={`h-full rounded-full ${meta.className}`}
                        initial={{ width: "0%" }}
                        animate={{ width: meta.width }}
                        transition={{ duration: 0.55, delay: 0.12 + skillIndex * 0.04, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>

      <section className="rounded-3xl border border-[#f4b860]/20 bg-[#f4b860]/10 p-5">
        <p className="district-label">Note</p>
        <p className="mt-3 leading-7 text-slate-300">
          Los niveles son descripciones honestas de experiencia, no porcentajes exactos. La idea es mostrar avance real y areas en crecimiento.
        </p>
      </section>
    </div>
  );
}
