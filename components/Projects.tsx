"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Projects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const trackEl = track.current!;
      // Only pin + horizontal-scroll on larger screens
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const scrollDistance = trackEl.scrollWidth - window.innerWidth;
        gsap.to(trackEl, {
          x: -scrollDistance,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${scrollDistance + window.innerHeight * 0.5}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="work" className="relative w-full overflow-hidden">
      <div className="flex min-h-screen flex-col justify-center py-20">
        <div className="mb-12 px-6 md:px-12">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent">
            Analysis &amp; Delivery Experience
          </p>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Cloud decisions, requirements, and delivery
          </h2>
          <p className="mt-4 max-w-lg text-ink/60">
            Contract work in cloud feasibility, platform research and
            cross-functional delivery complements my hands-on engineering projects.
          </p>
        </div>

        <div
          ref={track}
          className="flex gap-6 px-6 md:px-12"
          style={{ willChange: "transform" }}
        >
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
