"use client";

import { about } from "@/lib/data";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { iconFor } from "./SocialIcons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col items-center justify-center py-32"
    >
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-accent">
            Let&apos;s talk
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[12vw] font-bold leading-none tracking-tight md:text-[9vw]">
            Got a project?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Magnetic strength={0.5}>
            <a
              href={`mailto:${about.email}`}
              className="mt-10 inline-block font-display text-2xl text-ink underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-4xl"
            >
              {about.email}
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 flex items-center justify-center gap-5">
            {about.socials.map((s) => {
              const Icon = iconFor(s.label, s.url);
              const isMail = s.url.startsWith("mailto");
              return (
                <Magnetic key={s.label} strength={0.4}>
                  <a
                    href={s.url}
                    aria-label={s.label}
                    title={s.label}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    className="group relative flex h-16 w-16 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-accent hover:text-white hover:shadow-xl hover:shadow-accent/30"
                  >
                    <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                    <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs uppercase tracking-widest text-ink/0 transition-colors duration-300 group-hover:text-ink/60">
                      {s.label}
                    </span>
                  </a>
                </Magnetic>
              );
            })}
          </div>
        </Reveal>
      </div>

      <footer className="absolute bottom-6 left-0 w-full px-6 text-center text-xs text-ink/40 md:px-12">
        © {about.name} — Built with Next.js, Three.js & GSAP
      </footer>
    </section>
  );
}
