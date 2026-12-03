"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { about, roles } from "@/lib/data";
import Magnetic from "./Magnetic";
import Typewriter from "./Typewriter";

// The 3D canvas is client-only — never render it on the server.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-line", {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.15,
        delay: 0.2,
      })
        .from(
          ".hero-sub",
          { y: 30, autoAlpha: 0, duration: 0.9 },
          "-=0.5"
        )
        .from(
          ".hero-cta",
          { y: 20, autoAlpha: 0, duration: 0.8 },
          "-=0.5"
        )
        .from(
          ".hero-scroll",
          { autoAlpha: 0, duration: 0.8 },
          "-=0.3"
        );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>

      {/* Soft white halo to lift the text off the 3D blob for legibility */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.55)_35%,transparent_62%)]" />

      {/* Headline */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center [text-shadow:0_2px_30px_rgba(255,255,255,0.95)]">
        <p className="hero-line font-display text-2xl font-medium text-ink/60 md:text-4xl">
          Hi, I&apos;m {about.name.split(" ")[0]} 👋
        </p>
        <h1 className="hero-line mt-2 font-display text-[9vw] font-bold leading-[0.98] tracking-tight md:text-[6vw]">
          <span className="block text-ink/80">I&apos;m a</span>
          <span className="block text-accent md:whitespace-nowrap">
            <Typewriter words={roles} />
          </span>
        </h1>

        <p className="hero-sub mx-auto mt-8 max-w-xl text-balance text-base text-ink/70 md:text-lg">
          {about.tagline}
        </p>

        <div className="hero-cta mt-10 flex items-center justify-center gap-4">
          <Magnetic>
            <a
              href="#projects"
              className="inline-block rounded-full bg-accent px-8 py-4 font-medium text-bg shadow-lg shadow-accent/25 transition-colors"
            >
              View my work
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-block rounded-full border border-ink/25 px-8 py-4 font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg"
            >
              Get in touch
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-scroll absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-widest text-ink/50">
        <span>Scroll</span>
        <span className="h-10 w-[1px] animate-pulse bg-ink/40" />
      </div>
    </section>
  );
}
