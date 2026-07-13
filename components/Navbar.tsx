"use client";

import Magnetic from "./Magnetic";

const links = [
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Résumé", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 md:px-6 md:pt-5">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border border-white/60 bg-white/50 px-5 py-3 shadow-lg shadow-ink/[0.06] backdrop-blur-2xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/50">
        {/* subtle top highlight for the 'liquid glass' sheen */}
        <a
          href="#home"
          className="relative font-display text-lg font-bold tracking-tight"
        >
          Shubham K<span className="text-accent">.</span>
        </a>
        <nav className="flex items-center gap-1 md:gap-2">
          {links.map((l) => (
            <Magnetic key={l.href} strength={0.3}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-sm text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </a>
            </Magnetic>
          ))}
        </nav>
      </div>
    </header>
  );
}
