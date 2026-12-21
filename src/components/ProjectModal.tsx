"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    setImgIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const gallery = project?.gallery ?? [];
  const activeImg = gallery[imgIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b1020] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[11px] text-indigo-200">
                    {project.projectType}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {project.headlineMetric} · {project.metricLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Architecture Pipeline */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                How it works
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {project.pipeline.map((node, idx) => (
                  <div key={node.step} className="relative flex items-stretch gap-2">
                    <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-3.5">
                      <span className="font-mono text-[10px] text-indigo-300">
                        0{idx + 1}
                      </span>
                      <div className="mt-2 font-display text-sm font-semibold text-white">
                        {node.step}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        {node.detail}
                      </p>
                    </div>
                    {idx < project.pipeline.length - 1 && (
                      <div className="hidden items-center text-slate-600 lg:flex">
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Results & Technical Highlights */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                Key Results & Implementation
              </h4>
              <ul className="space-y-2.5">
                {project.details.map((d) => (
                  <li
                    key={d}
                    className="flex gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Optional transparent evaluation note */}
            {project.note && (
              <div className="mt-5 flex gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{project.note}</span>
              </div>
            )}

            {/* Gallery from project presentations */}
            {gallery.length > 0 && activeImg && (
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                    Evidence & Outputs ({imgIdx + 1}/{gallery.length})
                  </h4>
                  {gallery.length > 1 && (
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setImgIdx((i) => (i - 1 + gallery.length) % gallery.length)
                        }
                        aria-label="Previous image"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgIdx((i) => (i + 1) % gallery.length)}
                        aria-label="Next image"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2 sm:p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeImg.src}
                    alt={activeImg.alt}
                    className="mx-auto max-h-[380px] w-auto rounded-lg object-contain"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-300">{activeImg.caption}</span>
                  {activeImg.badge && (
                    <span className="rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-200">
                      {activeImg.badge}
                    </span>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {gallery.map((g, i) => (
                      <button
                        key={g.src}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                          i === imgIdx
                            ? "border-indigo-400/60 bg-indigo-500/20 text-indigo-100"
                            : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {i + 1}. {g.badge ?? "Image"}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Footer stack + links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-slate-200"
              >
                <Github className="h-4 w-4" />
                View Source
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

