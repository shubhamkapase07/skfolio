"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { devProjects, Project } from "@/lib/data";
import Reveal from "./Reveal";

function GridCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 shadow-xl shadow-ink/5"
      data-cursor="hover"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: project.accent }}
      />

      <div className="relative flex items-center justify-between">
        <span
          className="font-display text-5xl font-bold text-ink/10"
          aria-hidden
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="h-3 w-3 rounded-full"
          style={{ background: project.accent }}
        />
      </div>

      <h3 className="relative mt-4 font-display text-2xl font-semibold md:text-3xl">
        {project.title}
      </h3>
      <p className="relative mt-3 text-ink/60">{project.description}</p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="relative mt-6 flex gap-4 pt-2">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-transform hover:translate-x-1"
          >
            Live site ↗
          </a>
        )}
        {project.source && (
          <a
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
          >
            Code ↗
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function DevProjects() {
  return (
    <section id="projects" className="relative w-full py-32 md:py-48">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-accent">
            Data Engineering Projects
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            From raw data to useful systems
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-14 mt-4 max-w-lg text-ink/60">
            A course-based data pipeline leads the portfolio, with analytics,
            Kubernetes and a focused MLOps capstone as complementary work.
          </p>
        </Reveal>

        <div
          className={
            devProjects.length === 1
              ? "mx-auto max-w-xl"
              : "grid grid-cols-1 gap-6 md:grid-cols-2"
          }
        >
          {devProjects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <GridCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
