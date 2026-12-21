"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { GLIOMA_SLIDES } from "@/data/portfolio";

export function GradCamSlider() {
  const [patientIdx, setPatientIdx] = useState(0);
  const [position, setPosition] = useState(52);
  const [mode, setMode] = useState<"gradcam" | "lime">("gradcam");

  const slide = GLIOMA_SLIDES[patientIdx];
  const overlaySrc = mode === "gradcam" ? slide.overlay : slide.lime;

  return (
    <div className="flex flex-col gap-3">
      {/* Mode & patient selectors */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select MRI patient">
          {GLIOMA_SLIDES.map((s, idx) => {
            const active = idx === patientIdx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPatientIdx(idx)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? "border-indigo-400/60 bg-indigo-500/20 text-indigo-100"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex rounded-lg border border-white/10 bg-black/30 p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setMode("gradcam")}
            className={`rounded-md px-2 py-1 transition-colors ${
              mode === "gradcam"
                ? "bg-indigo-500/30 text-indigo-100"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Grad-CAM
          </button>
          <button
            type="button"
            onClick={() => setMode("lime")}
            className={`rounded-md px-2 py-1 transition-colors ${
              mode === "lime"
                ? "bg-emerald-500/25 text-emerald-100"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            LIME
          </button>
        </div>
      </div>

      {/* Interactive comparison frame */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl select-none">
        {/* Base raw MRI slice */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.mri}
          alt={`Raw T1CE MRI slice for ${slide.label}`}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Clipped overlay (Grad-CAM or LIME) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={overlaySrc}
            alt={`${mode === "gradcam" ? "Grad-CAM heatmap overlay" : "LIME superpixel overlay"} for ${slide.label}`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Vertical divider & drag handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.85)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-slate-950/85 text-white shadow-lg backdrop-blur-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Corner labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-100 backdrop-blur-sm">
          {mode === "gradcam" ? "Grad-CAM" : "LIME"}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-sm">
          Raw T1CE
        </span>

        {/* Accessible range input overlay (mouse + touch + keyboard) */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Reveal ${mode === "gradcam" ? "Grad-CAM heatmap" : "LIME superpixels"} over MRI for ${slide.label}`}
          className="gradcam-range absolute inset-0 h-full w-full opacity-0"
        />
      </div>

      {/* Caption bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
        <span className="font-mono text-[11px] text-emerald-300">
          Pred: {slide.prediction} · ✓ Correct
        </span>
        <span className="text-[11px] text-slate-400">
          Drag slider or use arrow keys
        </span>
      </div>
      <p className="text-xs leading-relaxed text-slate-400">{slide.note}</p>
    </div>
  );
}

