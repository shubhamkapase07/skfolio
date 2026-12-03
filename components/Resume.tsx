"use client";

import { about, resumeUrl } from "@/lib/data";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function Resume() {
  const fileName = `${about.name.replace(/\s+/g, "_")}_Data_Engineer_MLOps_Resume.pdf`;

  return (
    <section id="resume" className="relative w-full py-32 md:py-48">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="mb-4 text-center text-sm uppercase tracking-[0.3em] text-accent">
            Résumé
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-12 text-center font-display text-4xl font-bold md:text-6xl">
            Data Engineering &amp; MLOps résumé
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          {/* macOS-style window */}
          <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-2xl shadow-ink/20">
            {/* title bar */}
            <div className="relative flex h-11 items-center border-b border-ink/10 bg-gradient-to-b from-black/[0.04] to-black/[0.02] px-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="absolute left-1/2 -translate-x-1/2 text-xs font-medium text-ink/50">
                {fileName} — Preview
              </span>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-xs text-ink/40 transition-colors hover:text-accent"
                aria-label="Open résumé in new tab"
              >
                Open ↗
              </a>
            </div>

            {/* document preview — renders the PDF; falls back if missing */}
            <div className="h-[520px] bg-ink/[0.03] md:h-[680px]">
              <object
                data={`${resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
                type="application/pdf"
                className="h-full w-full"
              >
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="max-w-sm text-ink/60">
                    Your résumé preview will appear here. Add your PDF at{" "}
                    <code className="rounded bg-ink/10 px-1.5 py-0.5 text-sm">
                      public/resume.pdf
                    </code>
                    .
                  </p>
                  <a
                    href={resumeUrl}
                    className="text-sm font-medium text-accent hover:underline"
                  >
                    Download PDF ↓
                  </a>
                </div>
              </object>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex justify-center">
            <Magnetic>
              <a
                href={resumeUrl}
                download={fileName}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-medium text-bg shadow-lg shadow-accent/25 transition-colors"
              >
                Download Résumé
                <span aria-hidden>↓</span>
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
