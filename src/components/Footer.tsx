import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <Link href="/" className="text-lg font-bold gradient-text">
              Rythamo
            </Link>
            <p className="mt-2 text-sm text-muted">
              Building things for the web.
            </p>
          </div>

          <ul className="flex items-center gap-8">
            {[
              { href: "https://github.com/rythamo", label: "GitHub" },
              { href: "https://linkedin.com", label: "LinkedIn" },
              { href: "https://twitter.com", label: "Twitter" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="text-xs text-muted/60">
            &copy; {year} Rythamo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
