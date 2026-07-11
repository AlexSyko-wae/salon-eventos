"use client";

import { motion } from "framer-motion";
import { featuredProject } from "@/data/project";

function ListPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
      <p className="district-label">{title}</p>
      <ul className="mt-5 space-y-3">
        {items.map((item, index) => (
          <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4b860] font-display font-black text-[#16130d]">
              {index + 1}
            </span>
            <span className="leading-7 text-slate-300">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function FeaturedProject() {
  return (
    <div className="mt-8 space-y-6">
      <motion.section
        className="rounded-3xl border border-[#f4b860]/25 bg-[#f4b860]/10 p-5"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="district-label">{featuredProject.label}</p>
            <h2 className="mt-4 font-display text-4xl font-black uppercase tracking-wide sm:text-5xl">
              {featuredProject.name}
            </h2>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-[#68d8d6]">
              {featuredProject.type}
            </p>
          </div>
          <span className="w-fit rounded-full border border-[#68d8d6]/30 bg-[#68d8d6]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#68d8d6]">
            Project Completed
          </span>
        </div>

        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-200">
          {featuredProject.summary}
        </p>
      </motion.section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="district-label">Objective</p>
          <p className="mt-4 leading-8 text-slate-300">{featuredProject.objective}</p>
        </section>
        <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="district-label">Problem Solved</p>
          <p className="mt-4 leading-8 text-slate-300">{featuredProject.problem}</p>
        </section>
      </div>

      <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
        <p className="district-label">Tech Stack</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {featuredProject.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#68d8d6]/30 bg-[#68d8d6]/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.12em] text-[#68d8d6]"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <ListPanel title="Main Features" items={featuredProject.features} />
        <ListPanel title="Development Process" items={featuredProject.process} />
        <ListPanel title="Challenges" items={featuredProject.challenges} />
        <ListPanel title="Solutions" items={featuredProject.solutions} />
      </div>

      <ListPanel title="Learnings" items={featuredProject.learnings} />

      <section className="rounded-3xl border border-white/10 bg-black/25 p-5">
        <p className="district-label">Project Links</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled
            className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-slate-500"
          >
            GitHub link pending
          </button>
          <button
            type="button"
            disabled
            className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold uppercase tracking-[0.14em] text-slate-500"
          >
            Demo link pending
          </button>
        </div>
      </section>
    </div>
  );
}
