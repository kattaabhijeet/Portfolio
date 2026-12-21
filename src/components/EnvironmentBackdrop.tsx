"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CHAPTER_THEMES, type ChapterTheme } from "@/data/portfolio";

interface EnvironmentBackdropProps {
  activeChapter: ChapterTheme;
}

export function EnvironmentBackdrop({
  activeChapter,
}: EnvironmentBackdropProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [mouse, setMouse] = useState({ x: 50, y: 28 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {/* Fixed scroll-reactive atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 overflow-hidden"
        style={{
          backgroundColor: activeChapter.bg,
          transition: "background-color 900ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Top-left ambient orb */}
        <div
          className="absolute -left-[18%] -top-[22%] h-[68vh] w-[68vw] rounded-full blur-[120px]"
          style={{
            background: `radial-gradient(circle, ${activeChapter.glowA} 0%, transparent 70%)`,
            transition: "background 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Bottom-right ambient orb */}
        <div
          className="absolute -bottom-[24%] -right-[16%] h-[64vh] w-[62vw] rounded-full blur-[130px]"
          style={{
            background: `radial-gradient(circle, ${activeChapter.glowB} 0%, transparent 70%)`,
            transition: "background 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Subtle interactive spotlight */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background: `radial-gradient(520px circle at ${mouse.x}% ${mouse.y}%, ${activeChapter.accentSoft}, transparent 68%)`,
            transition: "background 300ms ease-out",
          }}
        />

        {/* Architectural grid pattern tinted per chapter */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, ${activeChapter.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${activeChapter.gridColor} 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 42%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 42%, black 35%, transparent 100%)",
            transition: "background-image 900ms ease",
          }}
        />

        {/* Soft vignette for crisp foreground contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 45%, rgba(0, 0, 0, 0.45) 100%)",
          }}
        />
      </div>

      {/* Top scroll progress line */}
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left"
        style={{
          scaleX: smoothProgress,
          backgroundColor: activeChapter.accent,
          boxShadow: `0 0 12px ${activeChapter.accent}`,
          transition: "background-color 600ms ease, box-shadow 600ms ease",
        }}
      />

      {/* Right-side floating chapter rail (desktop) */}
      <nav
        aria-label="Section chapters"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {CHAPTER_THEMES.map((chapter) => {
          const isActive = chapter.id === activeChapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="group flex items-center gap-2.5 py-0.5 text-right transition-all"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 opacity-100 text-slate-100"
                    : "translate-x-1 opacity-0 text-slate-400 group-hover:translate-x-0 group-hover:opacity-90"
                }`}
              >
                {chapter.label}
              </span>
              <span
                className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full transition-all duration-300"
                style={{
                  backgroundColor: isActive
                    ? chapter.accent
                    : "rgba(148, 163, 184, 0.28)",
                  boxShadow: isActive ? `0 0 14px ${chapter.accent}` : "none",
                  transform: isActive ? "scale(1.25)" : "scale(0.85)",
                }}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}

