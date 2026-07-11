"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const statItems = [
  { label: "Name", value: profile.name },
  { label: "Role", value: profile.role },
  { label: "Specialty", value: profile.specialty },
  { label: "Location", value: profile.location },
  { label: "Level", value: profile.level },
];

export default function AboutSection() {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <motion.aside
        className="rounded-3xl border border-white/10 bg-black/25 p-5"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <p className="district-label">Developer File</p>
        <div className="mt-5 rounded-2xl border border-[#f4b860]/25 bg-[#f4b860]/10 p-5">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#f4b860]/40 bg-[#101114] font-display text-4xl font-black text-[#f4b860] shadow-[0_0_28px_rgba(244,184,96,0.2)]">
            RV
          </div>
          <h2 className="mt-5 font-display text-3xl font-black uppercase tracking-wide">
            {profile.name}
          </h2>
          <p className="mt-2 text-sm font-bold uppercase tracking-[0.18em] text-[#68d8d6]">
            {profile.role}
          </p>
        </div>

        <dl className="mt-5 grid gap-3">
          {statItems.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <dt className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{item.label}</dt>
              <dd className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-white">{item.value}</dd>
            </div>
          ))}
        </dl>
      </motion.aside>

      <motion.div
        className="space-y-5"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
      >
        <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="district-label">Profile Summary</p>
          <p className="mt-4 text-lg leading-8 text-slate-300">{profile.summary}</p>
        </section>

        <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="district-label">Professional Goals</p>
          <div className="mt-5 grid gap-3">
            {profile.goals.map((goal, index) => (
              <div key={goal} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4b860] font-display font-black text-[#16130d]">
                  {index + 1}
                </span>
                <p className="leading-7 text-slate-300">{goal}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="district-label">Core Technologies</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {profile.coreTechnologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[#68d8d6]/30 bg-[#68d8d6]/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.12em] text-[#68d8d6]"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
}
