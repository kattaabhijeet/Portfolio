"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTER_THEMES, PROFILE, type ChapterTheme } from "@/data/portfolio";

interface NavbarProps {
  activeChapter: ChapterTheme;
}

const NAV_LINKS = CHAPTER_THEMES.filter((c) => c.id !== "top");

export function Navbar({ activeChapter }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-2.5 backdrop-blur-xl sm:px-5">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium text-slate-100"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg border font-mono text-[11px] font-semibold tracking-tight transition-colors duration-500"
            style={{
              borderColor: `${activeChapter.accent}66`,
              backgroundColor: activeChapter.accentSoft,
              color: activeChapter.accent,
            }}
          >
            KA
          </span>
          <span className="font-display font-semibold tracking-tight">
            {PROFILE.name}
          </span>
          <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
            / {activeChapter.index} {activeChapter.label.toLowerCase()}
          </span>
        </a>

        {/* Desktop links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeChapter.id === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-white/10"
                    style={{ backgroundColor: activeChapter.accentSoft }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-slate-950/90 p-2 backdrop-blur-xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {CHAPTER_THEMES.map((link) => {
                const isActive = activeChapter.id === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: isActive ? link.accent : "#64748b" }}
                    >
                      {link.index}
                    </span>
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

