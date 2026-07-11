"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { contactLinks } from "@/data/contact";

const inputClass =
  "mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-[#f4b860] focus:ring-2 focus:ring-[#f4b860]/20";
const errorClass = "border-[#c75f5f] focus:border-[#c75f5f] focus:ring-[#c75f5f]/20";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [status, setStatus] = useState("");

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setStatus("");
  };

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<ContactForm> = {
      name: form.name.trim() ? "" : "Escribe tu nombre.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "" : "Escribe un correo valido.",
      message: form.message.trim().length >= 10 ? "" : "Escribe un mensaje de al menos 10 caracteres.",
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus("Revisa los campos marcados.");
      return;
    }

    setStatus("Mensaje preparado correctamente. Cuando agregues backend o servicio de correo, este formulario podra enviarse.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <motion.aside
        className="rounded-3xl border border-white/10 bg-black/25 p-5"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <p className="district-label">Signal Channels</p>
        <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-wide">
          Contact Links
        </h2>
        <p className="mt-3 leading-7 text-slate-400">
          Enlaces preparados para agregar tus perfiles reales cuando los tengas listos.
        </p>

        <div className="mt-6 grid gap-3">
          {contactLinks.map((link) => (
            <div key={link.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{link.label}</p>
              {link.href ? (
                <a className="mt-2 block break-all font-display text-xl font-bold text-[#68d8d6]" href={link.href} target="_blank" rel="noreferrer">
                  {link.value}
                </a>
              ) : (
                <p className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-slate-400">
                  {link.value}
                </p>
              )}
              {link.pending && (
                <span className="mt-3 inline-flex rounded-full border border-[#f4b860]/25 bg-[#f4b860]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#f4b860]">
                  Pending real link
                </span>
              )}
            </div>
          ))}
        </div>
      </motion.aside>

      <motion.form
        onSubmit={submitForm}
        className="rounded-3xl border border-white/10 bg-black/25 p-5"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
        noValidate
      >
        <p className="district-label">Communication Terminal</p>
        <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-wide">
          Send Message
        </h2>

        <div className="mt-6 grid gap-4">
          <label className="text-sm font-bold uppercase tracking-[0.14em] text-slate-300">
            Nombre
            <input
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              className={`${inputClass} ${errors.name ? errorClass : ""}`}
              placeholder="Tu nombre"
            />
            {errors.name && <span className="mt-1 block text-xs text-[#ff9f9f]">{errors.name}</span>}
          </label>

          <label className="text-sm font-bold uppercase tracking-[0.14em] text-slate-300">
            Correo
            <input
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              className={`${inputClass} ${errors.email ? errorClass : ""}`}
              placeholder="correo@ejemplo.com"
              type="email"
            />
            {errors.email && <span className="mt-1 block text-xs text-[#ff9f9f]">{errors.email}</span>}
          </label>

          <label className="text-sm font-bold uppercase tracking-[0.14em] text-slate-300">
            Mensaje
            <textarea
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              className={`${inputClass} min-h-40 resize-none ${errors.message ? errorClass : ""}`}
              placeholder="Escribe tu mensaje..."
            />
            {errors.message && <span className="mt-1 block text-xs text-[#ff9f9f]">{errors.message}</span>}
          </label>
        </div>

        {status && (
          <p className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-300" role="status">
            {status}
          </p>
        )}

        <button type="submit" className="signal-button mt-6 w-full px-5 py-3 text-sm">
          Prepare Message
        </button>
      </motion.form>
    </div>
  );
}
