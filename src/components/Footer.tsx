import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm font-bold tracking-tight">
            Rythamo
          </Link>
          <span className="text-dim">&middot;</span>
          <span className="text-xs text-dim">&copy; {year}</span>
        </div>
        <div className="flex gap-6">
          {["GitHub", "LinkedIn", "Twitter"].map((name) => (
            <a
              key={name}
              href={`https://${name.toLowerCase()}.com`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-dim transition-colors hover:text-foreground"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
