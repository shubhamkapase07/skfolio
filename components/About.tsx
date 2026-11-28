"use client";

import { about, skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative w-full py-32 md:py-48">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-accent">
            About
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-4xl font-display text-3xl font-medium leading-tight md:text-5xl">
            {about.role} who connects ML workflows, cloud infrastructure
            and business needs —
            <span className="text-ink/40">
              {" "}
              translating requirements into reproducible pipelines, measurable
              acceptance criteria and production-ready delivery.
            </span>
          </h2>
        </Reveal>
      </div>

      {/* Skills marquee */}
      <div className="mt-20 overflow-hidden border-y border-ink/10 py-6">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...skills, ...skills].map((s, i) => (
            <span
              key={i}
              className="font-display text-2xl font-medium text-ink/50 md:text-4xl"
            >
              {s}
              <span className="ml-12 text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
