"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), {
    stiffness: 150,
    damping: 20,
  });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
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
      className="group relative flex h-[420px] w-[85vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-white p-8 shadow-xl shadow-ink/5 md:w-[440px]"
      data-cursor="hover"
    >
      {/* Accent glow */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: project.accent }}
      />

      <div className="relative flex items-start justify-between">
        <span className="text-sm text-ink/40">{project.year}</span>
        <span
          className="h-3 w-3 rounded-full"
          style={{ background: project.accent }}
        />
      </div>

      <div className="relative">
        <h3 className="font-display text-3xl font-semibold md:text-4xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-sm text-ink/60">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex gap-4">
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
      </div>
    </motion.div>
  );
}
