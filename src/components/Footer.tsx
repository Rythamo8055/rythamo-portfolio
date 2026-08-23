import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold tracking-tight">
              Rythamo
            </Link>
            <span className="text-dim">/</span>
            <span className="font-mono text-[10px] text-muted">&copy; {year}</span>
          </div>
          <div className="flex gap-8">
            {["GitHub", "LinkedIn", "Twitter"].map((name) => (
              <a
                key={name}
                href={`https://${name.toLowerCase()}.com`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-wider text-muted uppercase transition-colors hover:text-white"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
