"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const initialForm = { name: "", email: "", message: "" };

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "loading", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message right now.");
      }

      setForm(initialForm);
      setStatus({ type: "success", message: "Message sent. Thank you — we’ll be in touch." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <section id="contact" className="relative flex w-full justify-center overflow-hidden px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-blue/20 blur-[120px]" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass relative z-10 w-full max-w-2xl rounded-[2.5rem] p-6 sm:p-10 md:p-12"
      >
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Initiate <span className="text-neon-cyan">Sequence</span>
          </h2>
          <p className="text-gray-400">Tell us what you would like to create.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <label className="block text-sm text-gray-400" htmlFor="contact-name">
              Name
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={form.name}
                onChange={updateField}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-neon-cyan"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm text-gray-400" htmlFor="contact-email">
              Email
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={form.email}
                onChange={updateField}
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-neon-purple"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="block text-sm text-gray-400" htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              maxLength={5000}
              value={form.message}
              onChange={updateField}
              className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-neon-cyan"
              placeholder="Tell us about your project…"
            />
          </label>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={status.type === "loading"}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-premium-gradient py-4 font-bold text-white shadow-[0_0_20px_rgba(0,243,255,0.2)] transition-shadow hover:shadow-[0_0_30px_rgba(183,0,255,0.4)] disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
          >
            <span>{status.type === "loading" ? "Sending…" : "Send message"}</span>
            <Send size={18} />
          </motion.button>

          {status.message && (
            <p
              role="status"
              aria-live="polite"
              className={status.type === "error" ? "text-sm text-red-300" : status.type === "success" ? "text-sm text-emerald-300" : "text-sm text-gray-300"}
            >
              {status.message}
            </p>
          )}
        </form>
      </motion.div>
    </section>
  );
}
