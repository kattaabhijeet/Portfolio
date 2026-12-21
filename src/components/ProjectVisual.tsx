"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Scale,
  ShieldCheck,
  Terminal,
  TrafficCone,
} from "lucide-react";
import { GradCamSlider } from "./GradCamSlider";

interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  const [deepscanTab, setDeepscanTab] = useState<"arch" | "cm">("arch");

  if (projectId === "glioma") {
    return <GradCamSlider />;
  }

  if (projectId === "whybreak") {
    return (
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#060913] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <Terminal className="h-3 w-3" />
            illustrative cli flow
          </span>
        </div>

        <div className="space-y-3 p-5 font-mono text-xs leading-relaxed">
          <div>
            <span className="text-emerald-400">$</span>{" "}
            <span className="text-white">whybreak --test pytest --error trace.log</span>
          </div>

          <div className="space-y-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 text-[11px]">
            <div className="text-slate-400">
              <GitBranch className="mr-1.5 inline h-3 w-3 text-indigo-400" />
              Scanning recent Git diffs + AST import graph...
            </div>
            <div className="text-slate-400">
              Matching stack-trace frames &amp; affected test modules...
            </div>
          </div>

          <div className="space-y-2 pt-1">
            {[
              { rank: "#1", score: "0.91", label: "Most likely breaking commit", bar: "91%", color: "bg-indigo-400" },
              { rank: "#2", score: "0.64", label: "Transitive dependency change", bar: "64%", color: "bg-sky-400" },
              { rank: "#3", score: "0.41", label: "Adjacent test-path diff", bar: "41%", color: "bg-slate-400" },
            ].map((item) => (
              <div
                key={item.rank}
                className="rounded-xl border border-white/[0.08] bg-slate-950/70 p-3"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-white">
                    {item.rank} · {item.label}
                  </span>
                  <span className="text-indigo-300">{item.score}</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: item.bar }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
            <span>Local-first · Zero API keys</span>
            <span className="text-emerald-300">54/54 tests passing</span>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "debate") {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#070a15] p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-300">
            LangGraph · 6-Node State Machine
          </span>
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
            8 Rounds
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[
            { num: "01", title: "Topic Setup", desc: "Rules & agent roles" },
            { num: "02", title: "Agent Pro", desc: "Opening / rebuttal" },
            { num: "03", title: "Semantic Gate", desc: "FAISS duplicate check", highlight: true },
            { num: "04", title: "Agent Con", desc: "Turn-enforced counter" },
            { num: "05", title: "Memory Window", desc: "Sliding token budget" },
            { num: "06", title: "Judge Verdict", desc: "Scored JSON trace", final: true },
          ].map((node) => (
            <div
              key={node.num}
              className={`rounded-xl border p-3.5 ${
                node.highlight
                  ? "border-cyan-400/40 bg-cyan-500/10"
                  : node.final
                  ? "border-amber-400/40 bg-amber-500/10"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-slate-400">
                  {node.num}
                </span>
                {node.highlight && <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />}
                {node.final && <Scale className="h-3.5 w-3.5 text-amber-300" />}
              </div>
              <div className="mt-1.5 font-display text-sm font-semibold text-white">
                {node.title}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-400">{node.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.08] bg-slate-950/60 px-3.5 py-2.5 font-mono text-[10px] text-slate-300">
          <span>Loop: Pro ⇄ Con</span>
          <span className="text-cyan-300">cosine sim &lt; threshold</span>
        </div>
      </div>
    );
  }

  if (projectId === "deepscan") {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-black/35 p-0.5 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setDeepscanTab("arch")}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                deepscanTab === "arch"
                  ? "bg-indigo-500/30 text-indigo-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => setDeepscanTab("cm")}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                deepscanTab === "cm"
                  ? "bg-indigo-500/30 text-indigo-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Image Test Matrix
            </button>
          </div>
          <span className="font-mono text-[10px] text-emerald-300">
            Video: 4/4 correct
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2.5 shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              deepscanTab === "arch"
                ? "/images/projects/deepscan_architecture.png"
                : "/images/projects/deepscan_confusion.png"
            }
            alt={
              deepscanTab === "arch"
                ? "DeepScan three-branch cross-attention architecture"
                : "DeepScan image test confusion matrix (896 images)"
            }
            className="h-[300px] w-full object-contain"
          />
        </div>

        <p className="text-xs text-slate-400">
          {deepscanTab === "arch"
            ? "Splits video into frames (every 5th) and fuses spatial, texture, and spectral cues."
            : "Image test only (896 face images: 426 TN, 22 FP, 19 FN, 429 TP). Separate from the 4 video tests."}
        </p>
      </div>
    );
  }

  if (projectId === "flowcycle") {
    const lanes = [
      { lane: "North", count: 14, time: "42s", state: "GREEN", pct: "88%", bar: "bg-emerald-400" },
      { lane: "East", count: 9, time: "28s", state: "QUEUE", pct: "56%", bar: "bg-amber-400" },
      { lane: "South", count: 6, time: "18s", state: "WAIT", pct: "38%", bar: "bg-slate-400" },
      { lane: "West", count: 3, time: "10s", state: "WAIT", pct: "20%", bar: "bg-slate-500" },
    ];
    return (
      <div className="rounded-2xl border border-white/15 bg-[#070b14] p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-indigo-300">
            <TrafficCone className="h-3.5 w-3.5" />
            Adaptive Signal Controller
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            Illustrative logic
          </span>
        </div>

        <div className="space-y-2.5">
          {lanes.map((l) => (
            <div
              key={l.lane}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-white">
                  {l.lane} Lane{" "}
                  <span className="font-mono text-[10px] text-slate-400">
                    ({l.count} vehicles)
                  </span>
                </span>
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    l.state === "GREEN"
                      ? "text-emerald-300"
                      : l.state === "QUEUE"
                      ? "text-amber-300"
                      : "text-slate-400"
                  }`}
                >
                  {l.state} · {l.time}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className={`h-full rounded-full ${l.bar}`}
                  style={{ width: l.pct }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-2.5 font-mono text-[10px] text-emerald-100">
          <span>Queue-aware control loop</span>
          <span>green_time = f(queue_len)</span>
        </div>
      </div>
    );
  }

  // AI Document Extractor
  return (
    <div className="rounded-2xl border border-white/15 bg-[#070b14] p-5 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-300">
          Extraction Pipeline
        </span>
        <span className="font-mono text-[10px] text-emerald-300">
          Retry-safe
        </span>
      </div>

      <div className="flex flex-col items-center gap-2.5">
        {/* Source PDF */}
        <div className="flex w-full items-center gap-3 rounded-xl border border-rose-400/25 bg-rose-500/10 p-3.5">
          <FileText className="h-5 w-5 shrink-0 text-rose-300" />
          <div>
            <div className="text-xs font-semibold text-white">Unstructured PDF</div>
            <div className="text-[11px] text-slate-400">
              Uploaded via Flask web dashboard
            </div>
          </div>
        </div>

        <ArrowDown className="h-3.5 w-3.5 text-slate-500" />

        {/* Processing steps */}
        <div className="grid w-full grid-cols-3 gap-2">
          {["pdfplumber", "Gemini API", "Deduplication"].map((step, i) => (
            <div
              key={step}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-center"
            >
              <div className="font-mono text-[9px] text-indigo-300">0{i + 1}</div>
              <div className="mt-0.5 text-[11px] font-medium text-slate-100">
                {step}
              </div>
            </div>
          ))}
        </div>

        <ArrowDown className="h-3.5 w-3.5 text-slate-500" />

        {/* Structured XLSX */}
        <div className="w-full rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
              <FileSpreadsheet className="h-4 w-4 text-emerald-300" />
              Formatted Excel (.xlsx)
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
            {["Field", "Value", "Status"].map((h) => (
              <div
                key={h}
                className="rounded bg-slate-950/60 px-2 py-1 text-emerald-200"
              >
                {h}
              </div>
            ))}
            {["Key-Value", "Structured", "Clean"].map((v) => (
              <div
                key={v}
                className="rounded bg-white/[0.04] px-2 py-1 text-slate-300"
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1 font-mono text-[10px] text-slate-400">
        <span>Dynamic columns via OpenPyXL</span>
        <ArrowRight className="h-3 w-3" />
      </div>
    </div>
  );
}

