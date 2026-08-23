export default function Contact() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h2>
        <p className="mb-8 text-muted">
          Have an idea, project, or just want to say hi? I&apos;d love to hear from
          you.
        </p>

        <a
          href="mailto:hello@rythamo.dev"
          className="inline-block rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
}
