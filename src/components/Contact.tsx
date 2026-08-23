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
    <section className="relative px-6 py-24 md:px-10 md:py-32 lg:px-16" ref={ref}>
      <ContactSVG />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
        >
          Get in touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-lg text-lg text-muted"
        >
          Open to collaborations, projects, or just a conversation.
        </motion.p>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr]">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {[
              { label: "Name", key: "name", type: "text", placeholder: "Your name" },
              { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-3 block text-sm text-dim">{f.label}</label>
                <input
                  type={f.type}
                  required
                  value={form[f.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  placeholder={f.placeholder}
                  className="w-full border-b border-white/20 bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-dim focus:border-white/60"
                />
              </div>
            ))}
            <div>
              <label className="mb-3 block text-sm text-dim">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-dim focus:border-white/60"
              />
            </div>
            <button
              type="submit"
              className="border border-white/30 px-8 py-3 text-base font-medium text-foreground transition-all hover:bg-white hover:text-black"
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
            <div className="mb-4 text-sm text-dim">Elsewhere</div>
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-t border-white/10 py-5 transition-colors hover:border-white/20"
              >
                <span className="text-base">{s.name}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-dim transition-all group-hover:translate-x-1 group-hover:text-foreground">
                  <path d="M4 12L12 4M12 4H6M12 4v6" />
                </svg>
              </a>
            ))}
            <div className="border-t border-white/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
