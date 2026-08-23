"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";

const ContactSVG = dynamic(() => import("@/components/svg/ContactSVG"), { ssr: false });

const socials = [
  { name: "GitHub", url: "https://github.com/rythamo", handle: "@rythamo" },
  { name: "LinkedIn", url: "https://linkedin.com", handle: "/in/rythamo" },
  { name: "Twitter", url: "https://twitter.com", handle: "@rythamo" },
  { name: "Email", url: "mailto:hello@rythamo.dev", handle: "hello@rythamo.dev" },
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
    <section className="relative px-6 py-32" ref={ref}>
      <ContactSVG />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="mb-4 block font-mono text-xs tracking-[0.3em] text-muted uppercase">
            Contact
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Say hello.
          </h2>
          <p className="max-w-md text-sm text-muted">
            Open to collaborations, projects, or just a conversation.
          </p>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { label: "Name", key: "name", type: "text", placeholder: "Your name" },
              { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
            ].map((field) => (
              <div key={field.key}>
                <label className="mb-2 block font-mono text-[10px] tracking-wider text-muted uppercase">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  required
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-dim focus:border-white/60"
                />
              </div>
            ))}

            <div>
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-muted uppercase">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-dim focus:border-white/60"
              />
            </div>

            <button
              type="submit"
              className="border border-white px-8 py-3 text-xs font-medium tracking-widest uppercase text-white transition-all hover:bg-white hover:text-black"
            >
              Send
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-0"
          >
            {socials.map((s, i) => (
              <motion.a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="group flex items-center justify-between border-t border-white/10 py-6 transition-colors hover:border-white/30"
              >
                <div>
                  <div className="text-sm font-bold">{s.name}</div>
                  <div className="mt-1 font-mono text-xs text-muted">{s.handle}</div>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-muted transition-all group-hover:translate-x-1 group-hover:text-white"
                >
                  <path d="M4 12L12 4M12 4H6M12 4v6" />
                </svg>
              </motion.a>
            ))}
            <div className="border-t border-white/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
