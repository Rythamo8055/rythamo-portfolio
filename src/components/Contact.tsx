"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";

const ContactSVG = dynamic(() => import("@/components/svg/ContactSVG"), { ssr: false });

const socials = [
  { name: "GitHub", url: "https://github.com/rythamo" },
  { name: "LinkedIn", url: "https://linkedin.com" },
  { name: "Twitter", url: "https://twitter.com" },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:hello@rythamo.dev?subject=From ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.name} (${form.email})`;
  };

  return (
    <section className="relative px-6 py-24 md:py-32" ref={ref}>
      <ContactSVG />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight md:text-4xl"
        >
          Get in touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 max-w-md text-[15px] text-muted"
        >
          Open to collaborations, projects, or just a conversation.
        </motion.p>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { label: "Name", key: "name", type: "text", placeholder: "Your name" },
              { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-2 block text-xs text-dim">{f.label}</label>
                <input
                  type={f.type}
                  required
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  placeholder={f.placeholder}
                  className="w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-dim focus:border-white/60"
                />
              </div>
            ))}
            <div>
              <label className="mb-2 block text-xs text-dim">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full resize-none border-b border-white/20 bg-transparent py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-dim focus:border-white/60"
              />
            </div>
            <button
              type="submit"
              className="border border-white/30 px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-white hover:text-black"
            >
              Send message
            </button>
          </motion.form>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="mb-4 text-xs text-dim">Elsewhere</div>
            <div className="space-y-0">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-t border-white/10 py-4 transition-colors hover:border-white/20"
                >
                  <span className="text-sm">{s.name}</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-dim transition-all group-hover:translate-x-1 group-hover:text-foreground">
                    <path d="M3 11L11 3M11 3H5M11 3v6" />
                  </svg>
                </a>
              ))}
              <div className="border-t border-white/10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
