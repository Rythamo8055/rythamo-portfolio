import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row md:px-10 lg:px-16">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-base font-bold tracking-tight">
            Ryth
          </Link>
          <span className="text-dim">&middot;</span>
          <span className="text-sm text-dim">&copy; {year}</span>
        </div>
        <div className="flex gap-8">
          {["GitHub", "LinkedIn", "Twitter"].map((name) => (
            <a
              key={name}
              href={`https://${name.toLowerCase()}.com`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-dim transition-colors hover:text-foreground"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
