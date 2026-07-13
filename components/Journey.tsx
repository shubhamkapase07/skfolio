"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journey } from "@/lib/data";
import Building from "./Building3D";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Journey() {
  const section = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // The center line "draws" from top to bottom as you scroll through.
      if (line.current && !reduced) {
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: {
              trigger: section.current,
              start: "top 60%",
              end: "bottom 80%",
              scrub: 0.6,
            },
          }
        );
      }

      // Each milestone reveals as it enters the viewport.
      gsap.utils.toArray<HTMLElement>(".milestone").forEach((el) => {
        const fromX = el.dataset.side === "left" ? -60 : 60;
        gsap.fromTo(
          el,
          { autoAlpha: 0, x: reduced ? 0 : fromX, y: 30 },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Pulse each node dot when it activates.
      gsap.utils.toArray<HTMLElement>(".node").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: "back.out(2)",
            scrollTrigger: { trigger: el, start: "top 78%" },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="journey" className="relative w-full py-32 md:py-48">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent">
            The Journey
          </p>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            How I got here
          </h2>
        </div>

        <div className="relative">
          {/* Track (faint) */}
          <div className="absolute left-6 top-0 h-full w-[2px] -translate-x-1/2 bg-ink/10 md:left-1/2" />
          {/* Progress line (draws with scroll) */}
          <div
            ref={line}
            className="absolute left-6 top-0 h-full w-[2px] -translate-x-1/2 bg-accent md:left-1/2"
            style={{ transformOrigin: "top" }}
          />

          <div className="flex flex-col gap-20 md:gap-28">
            {journey.map((m, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              return (
                <div
                  key={m.year}
                  className="milestone relative flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-12"
                  data-side={side}
                >
                  {/* node dot on the line */}
                  <span className="node absolute left-6 top-2 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-bg bg-accent shadow-[0_0_0_4px_rgba(107,77,255,0.2)] md:left-1/2" />

                  {/* content + building, arranged by side */}
                  {side === "left" ? (
                    <>
                      <div className="pl-14 md:pl-0 md:pr-12 md:text-right">
                        <Content m={m} />
                      </div>
                      <div className="mt-6 flex justify-start pl-14 md:mt-0 md:pl-12">
                        <Building type={m.building} />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="order-2 mt-6 flex justify-start pl-14 md:order-1 md:mt-0 md:justify-end md:pr-12">
                        <Building type={m.building} />
                      </div>
                      <div className="order-1 pl-14 md:order-2 md:pl-12">
                        <Content m={m} />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Content({ m }: { m: (typeof journey)[number] }) {
  return (
    <div>
      <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-accent">
        {m.year}
      </span>
      <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
        {m.title}
      </h3>
      <p className="mt-1 text-lg text-ink/70">{m.place}</p>
      <p className="mt-3 max-w-md text-ink/60 md:ml-auto">{m.description}</p>
    </div>
  );
}
