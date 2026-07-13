"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (!canHover) return;

    setEnabled(true);

    // Elements are always in the DOM (see JSX below), so refs are populated.
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let scale = 1;
    let targetScale = 1;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const setLens = (on: boolean) => {
      // Clear magnifier lens — no blur, just a punchier "optical" pop
      // (extra saturation/contrast) so it reads like glass, not frost.
      const filter = on ? "saturate(1.7) contrast(1.06) brightness(1.03)" : "none";
      ring.style.setProperty("backdrop-filter", filter);
      ring.style.setProperty("-webkit-backdrop-filter", filter);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a, button, [data-cursor='hover']");
      if (interactive) {
        // Transparent convex glass loupe that scales in like a zoom.
        ring.style.width = "72px";
        ring.style.height = "72px";
        ring.style.background = "rgba(255,255,255,0.04)";
        ring.style.borderColor = "rgba(255,255,255,0.85)";
        ring.style.boxShadow =
          "inset 0 2px 6px rgba(255,255,255,0.8), inset 0 -3px 8px rgba(107,77,255,0.2), 0 12px 34px rgba(20,19,26,0.14)";
        setLens(true);
        targetScale = 1.12;
        dot.style.opacity = "0";
      } else {
        ring.style.width = "32px";
        ring.style.height = "32px";
        ring.style.background = "transparent";
        ring.style.borderColor = "rgba(20,19,26,0.35)";
        ring.style.boxShadow = "none";
        setLens(false);
        targetScale = 1;
        dot.style.opacity = "1";
      }
    };

    let frame = 0;
    const loop = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      scale += (targetScale - scale) * 0.18;
      // translate(-50%,-50%) keeps it centered as the ring grows/shrinks.
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      frame = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div
      aria-hidden
      style={{
        opacity: enabled ? 1 : 0,
        transition: "opacity 0.3s",
      }}
    >
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-accent transition-opacity duration-200"
        style={{ marginLeft: -4, marginTop: -4 }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 rounded-full border transition-[width,height,background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out"
        style={{ borderColor: "rgba(20,19,26,0.35)" }}
      />
    </div>
  );
}
