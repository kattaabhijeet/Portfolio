"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  ZoomIn,
} from "lucide-react";
import {
  CERTIFICATIONS,
  CHAPTER_THEMES,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PUBLICATION,
  SKILL_GROUPS,
  type ChapterTheme,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { EnvironmentBackdrop } from "./EnvironmentBackdrop";
import { Navbar } from "./Navbar";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectModal } from "./ProjectModal";
import { CertLightbox, type LightboxAsset } from "./CertLightbox";
import { ContactSection } from "./ContactSection";

const FILTER_CATEGORIES: ProjectCategory[] = ["All", "AI / ML", "Software"];

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export function PortfolioApp() {
  const [activeChapterId, setActiveChapterId] = useState<string>("top");
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [lightbox, setLightbox] = useState<LightboxAsset | null>(null);
  const [copiedHeroEmail, setCopiedHeroEmail] = useState(false);

  const activeChapter: ChapterTheme = useMemo(
    () =>
      CHAPTER_THEMES.find((c) => c.id === activeChapterId) ?? CHAPTER_THEMES[0],
    [activeChapterId]
  );

  // Sync CSS variables so borders/scrollbars/selection shift smoothly with active section
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--env-bg", activeChapter.bg);
    root.style.setProperty("--env-accent", activeChapter.accent);
    root.style.setProperty("--env-accent-soft", activeChapter.accentSoft);
  }, [activeChapter]);

  // Track which chapter dominates the viewport center
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-chapter]")
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute("data-chapter");
          if (id) setActiveChapterId(id);
        }
      },
      {
        rootMargin: "-30% 0px -40% 0px",
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const handleCopyHeroEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedHeroEmail(true);
      setTimeout(() => setCopiedHeroEmail(false), 1800);
    } catch {
      setCopiedHeroEmail(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-200">
      <EnvironmentBackdrop activeChapter={activeChapter} />
      <Navbar activeChapter={activeChapter} />

      <main>
        {/* ==================== 01 HERO ==================== */}
        <section
          id="top"
          data-chapter="top"
          className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-6 lg:pt-32"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Left */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] text-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </div>

              <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {PROFILE.name}
                <span className="mt-2 block bg-gradient-to-r from-sky-300 via-indigo-200 to-cyan-200 bg-clip-text text-transparent">
                  AI/ML &amp; Software.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.tagline}
              </p>

              {/* Quick actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:bg-sky-300"
                >
                  Explore Projects
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
                >
                  Contact Me
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {PROFILE.resumeUrl ? (
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-white"
                  >
                    <FileText className="h-4 w-4" />
                    Resume
                  </a>
                ) : (
                  <span
                    title="Redacted resume PDF will be linked soon"
                    className="inline-flex cursor-default items-center gap-2 rounded-xl border border-dashed border-white/15 px-4 py-3 text-xs font-mono text-slate-400"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Resume PDF soon
                  </span>
                )}
              </div>

              {/* Direct social strip */}
              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={handleCopyHeroEmail}
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  {copiedHeroEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  {copiedHeroEmail ? "Copied email!" : PROFILE.email}
                </button>
              </div>
            </motion.div>

            {/* Hero Right: Profile Snapshot Card (Education on top, larger font, 3 stats) */}
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5"
            >
              <div className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-glow">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    profile.json
                  </span>
                </div>

                {/* Education prominently at the top with larger font */}
                <div className="flex items-start gap-3.5 rounded-2xl border border-sky-400/20 bg-sky-500/[0.07] p-4 sm:p-5">
                  <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-sky-300" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                      Education
                    </div>
                    <div className="mt-1 font-display text-lg font-bold leading-snug text-white">
                      {PROFILE.education.degree}
                    </div>
                    <div className="mt-1 text-sm text-slate-300">
                      {PROFILE.education.school}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-slate-400">
                      {PROFILE.education.period}
                    </div>
                  </div>
                </div>

                {/* 3 balanced proof stats (Glioma stat removed) */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {[
                    { value: "2", label: "AI Internships (2026)" },
                    { value: "6", label: "Shipped Projects" },
                    { value: "1", label: "Springer Paper" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-white/[0.08] bg-slate-950/50 p-3.5 text-center"
                    >
                      <div className="font-display text-2xl font-bold tracking-tight text-white">
                        {s.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-400">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <div className="mt-16 flex items-center justify-center lg:justify-start">
            <a
              href="#experience"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-white"
            >
              Scroll to explore
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </section>

        {/* ==================== 02 EXPERIENCE ==================== */}
        <section
          id="experience"
          data-chapter="experience"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <motion.div {...reveal} className="mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
              02 / Experience
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Production AI &amp; software work.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Two virtual AI engineering internships across 2026 — shipping merged PRs,
              multi-agent microservices, MCP servers, and semantic retrieval pipelines.
            </p>
          </motion.div>

          <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-cyan-400/50 before:via-cyan-400/20 before:to-transparent md:before:block">
            {EXPERIENCE.map((job, idx) => (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative md:pl-14"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-8 hidden h-3 w-3 rounded-full border-2 border-cyan-300 bg-[#07121B] shadow-[0_0_16px_rgba(34,211,238,0.65)] md:block"
                />

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{job.period}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-400">{job.location}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                        {job.role}{" "}
                        <span className="font-normal text-slate-400">
                          — {job.company}
                        </span>
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-2 text-right">
                      <div className="font-display text-lg font-bold text-cyan-200">
                        {job.stat.value}
                      </div>
                      <div className="font-mono text-[10px] text-slate-300">
                        {job.stat.label}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {job.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-3 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ==================== 03 PROJECTS ==================== */}
        <section
          id="projects"
          data-chapter="projects"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <motion.div {...reveal} className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-300">
              03 / Projects
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Tested systems, real evidence.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Six projects split cleanly between{" "}
              <span className="font-medium text-white">AI / ML</span> and{" "}
              <span className="font-medium text-white">Software</span> — each shown with
              its architecture, key numbers, and source code.
            </p>
          </motion.div>

          {/* Clean Filter Pills: ONLY All, AI / ML, Software (no duplicates!) */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {FILTER_CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`relative rounded-xl border px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "border-indigo-400/50 text-white"
                      : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-indigo-500/20"
                    />
                  )}
                  {cat}{" "}
                  <span className="ml-1 font-mono text-[10px] opacity-70">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* All 6 projects presented with the SAME uniform showcase layout */}
          <div className="space-y-6">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="glass-panel glass-panel-hover overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  {/* Left: uniform metadata, stats, tools & CTAs */}
                  <div className="lg:col-span-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-indigo-400/35 bg-indigo-500/15 px-3 py-1 font-mono text-[11px] text-indigo-200">
                        {project.category}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300">
                        {project.projectType}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {project.stats.map((st) => (
                        <div
                          key={st.label}
                          className="rounded-2xl border border-white/10 bg-slate-950/50 p-3"
                        >
                          <div className="font-display text-lg font-bold text-indigo-200 sm:text-xl">
                            {st.value}
                          </div>
                          <div className="mt-0.5 text-[10px] leading-snug text-slate-400">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {project.footnote && (
                      <p className="mt-4 text-xs leading-relaxed text-slate-400">
                        {project.footnote}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-indigo-300"
                      >
                        <Layers className="h-4 w-4" />
                        Inspect pipeline{project.gallery?.length ? " & charts" : ""}
                      </button>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                      </a>
                    </div>
                  </div>

                  {/* Right: rich interactive / schematic visual for every project */}
                  <div className="lg:col-span-6">
                    <ProjectVisual projectId={project.id} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ==================== 04 SKILLS ==================== */}
        <section
          id="skills"
          data-chapter="skills"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <motion.div {...reveal} className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300">
              04 / Technical Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Tools I ship with.
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-panel glass-panel-hover rounded-3xl p-6"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: group.accent,
                      boxShadow: `0 0 12px ${group.accent}`,
                    }}
                  />
                  <h3 className="font-display text-base font-semibold text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-slate-950/45 px-2.5 py-1.5 font-mono text-[11px] text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ==================== 05 PUBLICATION ==================== */}
        <section
          id="publication"
          data-chapter="publication"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <motion.div {...reveal} className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber-300">
              05 / Publication
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Accepted research paper.
            </h2>
          </motion.div>

          <motion.article
            {...reveal}
            className="glass-panel overflow-hidden rounded-3xl border border-amber-400/20 p-6 sm:p-8 lg:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-xs font-medium text-amber-200">
                    <BookOpen className="h-3.5 w-3.5" />
                    {PUBLICATION.status}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {PUBLICATION.venue} · {PUBLICATION.date} ·{" "}
                    {PUBLICATION.location}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                  {PUBLICATION.title}
                </h3>

                <p className="mt-2 text-xs text-amber-200/80">
                  {PUBLICATION.venueFull}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {PUBLICATION.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {PUBLICATION.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-sm leading-relaxed text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        title: "ICDECT-2026 · Certificate of Appreciation",
                        subtitle: `${PUBLICATION.venueFull} · ${PUBLICATION.date}`,
                        image: PUBLICATION.certificateImage,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    <ZoomIn className="h-4 w-4" />
                    View Presentation Certificate
                  </button>
                  <span className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs text-slate-400">
                    DOI link will be added on publication
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: "ICDECT-2026 · Certificate of Appreciation",
                      subtitle: `${PUBLICATION.venueFull} · ${PUBLICATION.date}`,
                      image: PUBLICATION.certificateImage,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-2xl border border-amber-400/25 bg-white p-1.5 shadow-2xl transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PUBLICATION.certificateImage}
                    alt="ICDECT-2026 Springer Paper Presentation Certificate"
                    className="w-full rounded-xl object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition-colors group-hover:bg-slate-950/35">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 px-3.5 py-1.5 font-mono text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                      Click to enlarge
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </motion.article>
        </section>

        {/* ==================== 06 CERTIFICATIONS ==================== */}
        <section
          id="certifications"
          data-chapter="certifications"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
        >
          <motion.div {...reveal} className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-violet-300">
              06 / Certifications
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Verified credentials.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Click any certificate to inspect it full-size, or use the verification link
              where issued.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: cert.title,
                      subtitle: `${cert.issuer} · ${cert.date}${
                        cert.credentialId ? ` · ID: ${cert.credentialId}` : ""
                      }`,
                      image: cert.image,
                      verifyUrl: cert.verifyUrl,
                    })
                  }
                  className="group relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition-colors group-hover:bg-slate-950/35">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/85 px-3 py-1.5 font-mono text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                      Preview
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-violet-300">
                        <Award className="h-3.5 w-3.5" />
                        {cert.date}
                      </span>
                      {cert.credentialId && (
                        <span className="text-slate-400">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300">{cert.issuer}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {cert.meta}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          title: cert.title,
                          subtitle: `${cert.issuer} · ${cert.date}`,
                          image: cert.image,
                          verifyUrl: cert.verifyUrl,
                        })
                      }
                      className="text-xs font-medium text-slate-300 hover:text-white"
                    >
                      View full certificate
                    </button>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200"
                      >
                        Verify
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ==================== 07 CONTACT ==================== */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] px-5 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="font-mono">
            © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js &amp; Framer Motion
          </div>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-white">
              Back to top
            </a>
            <button
              type="button"
              onClick={handleCopyHeroEmail}
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Copy className="h-3 w-3" />
              {copiedHeroEmail ? "Copied" : PROFILE.email}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertLightbox asset={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
