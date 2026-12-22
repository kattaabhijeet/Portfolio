"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  AlertCircle,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    botcheck: "",
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.botcheck) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address (e.g., name@company.com).");
      return;
    }

    // If Web3Forms key isn't configured yet, gracefully open a prefilled email draft
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === "your_web3forms_access_key_here") {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${form.name}${form.company ? ` (${form.company})` : ""}`
      );
      const body = encodeURIComponent(
        `Hi Abhijeet,\n\n${form.message}\n\n— ${form.name}\nEmail: ${form.email}${
          form.company ? `\nCompany / Role: ${form.company}` : ""
        }`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setFeedback(
        "Opened your email app with your message prefilled. Once the Web3Forms key is added in Vercel, this form sends directly to my inbox."
      );
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio contact from ${form.name}`,
          from_name: "Portfolio Website",
          replyto: form.email,
          name: form.name,
          email: form.email,
          company: form.company || "Not specified",
          message: form.message,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setFeedback("Thanks for reaching out! Your message has been sent directly to my inbox.");
        setForm({ name: "", email: "", company: "", message: "", botcheck: "" });
      } else {
        setStatus("error");
        setFeedback(
          data.message || "Something went wrong sending your message. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. Please email me directly instead.");
    }
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6 lg:py-32"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: direct links */}
        <div className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-teal-300">
            07 / Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s build something real.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            Open to AI/ML and software engineering roles, internships, and collaborative
            builds. I can join immediately — drop a message here and it lands straight in my
            inbox.
          </p>

          <div className="mt-8 space-y-3">
            {/* Email card + copy */}
            <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Email
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-teal-300"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 hover:bg-white/10"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4 text-sm font-medium text-slate-200 hover:text-white"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                  <Linkedin className="h-4 w-4" />
                </div>
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4 text-sm font-medium text-slate-200 hover:text-white"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200">
                  <Github className="h-4 w-4" />
                </div>
                GitHub
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2 font-mono text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-teal-400" />
              {PROFILE.location} · Immediate availability
            </div>
          </div>
        </div>

        {/* Right column: Contact form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel rounded-3xl p-6 sm:p-8"
            noValidate
          >
            <div className="mb-6">
              <h3 className="font-display text-xl font-semibold text-white">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Leave your name and details — I&apos;ll receive an email notification right away.
              </p>
            </div>

            {/* Honeypot */}
            <input
              type="text"
              name="botcheck"
              value={form.botcheck}
              onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                  Your Name *
                </span>
                <input
                  type="text"
                  required
                  placeholder="Alex Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                  Your Email *
                </span>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                Company / Role (optional)
              </span>
              <input
                type="text"
                placeholder="Recruiter @ Acme AI · AI/ML Engineer role"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-300">
                Message *
              </span>
              <textarea
                required
                rows={4}
                placeholder="Hi Abhijeet, I saw your portfolio and would love to chat about..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-y rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
              />
            </label>

            {feedback && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed ${
                  status === "sent"
                    ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-100"
                    : "border-rose-400/30 bg-rose-500/10 text-rose-100"
                }`}
              >
                {status === "sent" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition-all hover:-translate-y-0.5 hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

