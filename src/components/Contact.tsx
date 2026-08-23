"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";

const ContactBackground = dynamic(
  () => import("@/components/three/ContactBackground"),
  { ssr: false }
);

const socials = [
  { name: "GitHub", url: "https://github.com/rythamo", icon: "GH" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "LI" },
  { name: "Twitter", url: "https://twitter.com", icon: "TW" },
  { name: "Email", url: "mailto:hello@rythamo.dev", icon: "@" },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:hello@rythamo.dev?subject=From ${formState.name}&body=${encodeURIComponent(formState.message)}%0A%0AFrom: ${formState.name} (${formState.email})`;
    window.location.href = mailto;
  };

  return (
    <section className="relative px-6 py-32" ref={ref}>
      <ContactBackground />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-accent-light uppercase">
            Contact
          </span>
          <h2 className="mb-6 text-4xl font-bold md:text-5xl">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted">
            Have a project in mind? Want to collaborate? Or just want to say hi?
            I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-muted">
                Name
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-muted">
                Email
              </label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-muted">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/20"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="magnetic-btn w-full rounded-xl bg-accent py-4 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
            >
              Send Message
            </button>
          </motion.form>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h3 className="mb-6 text-lg font-semibold">Find me elsewhere</h3>
            <div className="grid grid-cols-2 gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent-light transition-colors group-hover:bg-accent/20">
                    {social.icon}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{social.name}</div>
                    <div className="text-xs text-muted">
                      {social.name === "Email" ? "hello@rythamo.dev" : social.url.replace("https://", "")}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
