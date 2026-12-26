"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Database,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { CopyBundle, Lang, ScenarioId } from "@/lib/i18n";
import { SpeedLineAccent } from "@/components/FinakoLogo";

interface HeroStageProps {
  copy: CopyBundle;
  lang: Lang;
}

const CYCLE_MS = 7000;

export function HeroStage({ copy, lang }: HeroStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const tabs = copy.hero.stageTabs;
  const [activeId, setActiveId] = useState<ScenarioId>(tabs[0].id);
  const [manualPaused, setManualPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const isAutoPlaying =
    !manualPaused && !hovered && !focused && !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const idx = tabs.findIndex((tab) => tab.id === current);
        const nextIdx = (idx + 1) % tabs.length;
        return tabs[nextIdx].id;
      });
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, tabs]);

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  const handleSelectTab = (id: ScenarioId) => {
    setActiveId(id);
    setManualPaused(true);
  };

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-[var(--border-hairline)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-80"
        style={{
          maskImage:
            "radial-gradient(ellipse 82% 72% at 62% 38%, black 18%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 72% at 62% 38%, black 18%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        {/* Left editorial column (~44%) */}
        <div className="min-w-0 lg:col-span-5">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold tracking-[-0.035em] leading-[1.06] text-[var(--text-primary)]"
            style={{ fontSize: "clamp(2.35rem, 4.4vw, 3.85rem)" }}
          >
            {copy.hero.headlineStart}
            <span className="text-[var(--accent)]">
              {copy.hero.headlineAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[48ch] text-[15.5px] leading-[1.65] text-[var(--text-secondary)]"
          >
            {copy.hero.subtitle}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a href="#systems" className="btn-primary px-5 py-2.5">
              <span>{copy.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a href="#simulator" className="btn-secondary px-4 py-2.5">
              <SlidersHorizontal
                className="h-4 w-4 shrink-0 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <span>{copy.hero.secondaryCta}</span>
            </a>
          </motion.div>

          <motion.dl
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border-hairline)] pt-6"
          >
            {copy.hero.proof.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="sr-only">{item.label}</dt>
                <dd className="tabular-nums text-[19px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                  {item.value}
                </dd>
                <dd className="mt-0.5 text-[12.5px] leading-[1.35] text-[var(--text-muted)]">
                  {item.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right telemetry stage (~56%) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-7"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
        >
          <div className="stage-frame overflow-hidden">
            {/* Stage header bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <SpeedLineAccent className="shrink-0" />
                <span className="truncate font-mono text-[11.5px] font-medium text-[var(--text-muted)]">
                  {activeTab.short}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-tight text-[var(--status-ok)] tabular-nums">
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-[var(--accent)] ${
                      isAutoPlaying ? "animate-pulse" : ""
                    }`}
                    aria-hidden="true"
                  />
                  {activeTab.status}
                </span>
              </div>
            </div>

            {/* 5 scenario selector tabs */}
            <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-recessed)]/60 px-2.5 py-2 sm:px-3.5">
              <div
                role="tablist"
                aria-label={lang === "id" ? "Skenario sistem live" : "Live system scenarios"}
                className="flex flex-wrap items-center justify-center gap-1 sm:grid sm:grid-cols-5"
              >
                {tabs.map((tab) => {
                  const isActive = tab.id === activeId;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => handleSelectTab(tab.id)}
                      className={`relative z-10 cursor-pointer rounded-[9px] px-2.5 py-1.5 text-center text-[12px] font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-stage-tab"
                          transition={{ type: "spring", stiffness: 430, damping: 34 }}
                          className="absolute inset-0 -z-10 rounded-[9px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                        />
                      )}
                      {tab.short}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thin cycle progress hairline */}
            <div className="h-[2px] w-full bg-transparent">
              {isAutoPlaying && (
                <motion.div
                  key={`${activeId}-progress`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                  className="h-full w-full origin-left bg-[var(--accent)]/60"
                />
              )}
            </div>

            {/* Active micro-visualization viewport */}
            <div className="relative flex min-h-[320px] flex-col justify-between p-4 sm:min-h-[336px] sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeId}-${lang}`}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col justify-between"
                >
                  {activeId === "gateway" && <GatewayScene lang={lang} reduced={!!prefersReducedMotion} />}
                  {activeId === "rfp" && <RfpScene lang={lang} reduced={!!prefersReducedMotion} />}
                  {activeId === "account" && <AccountScene lang={lang} reduced={!!prefersReducedMotion} />}
                  {activeId === "deck" && <DeckScene lang={lang} reduced={!!prefersReducedMotion} />}
                  {activeId === "pos" && <PosScene lang={lang} reduced={!!prefersReducedMotion} />}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stage footer caption + pause/resume */}
            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)]/45 px-4 py-3 sm:px-5">
              <p className="min-w-0 text-[12.5px] leading-[1.45] text-[var(--text-secondary)]">
                {activeTab.caption}
              </p>
              <button
                type="button"
                onClick={() => setManualPaused((prev) => !prev)}
                aria-label={
                  manualPaused
                    ? lang === "id"
                      ? "Lanjutkan rotasi otomatis"
                      : "Resume auto cycle"
                    : lang === "id"
                      ? "Jeda rotasi otomatis"
                      : "Pause auto cycle"
                }
                title={
                  manualPaused
                    ? lang === "id"
                      ? "Lanjutkan"
                      : "Resume"
                    : lang === "id"
                      ? "Jeda"
                      : "Pause"
                }
                className="btn-secondary h-7 w-7 p-0 shrink-0 rounded-[8px]"
              >
                {manualPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface SceneProps {
  lang: Lang;
  reduced: boolean;
}

/* 1. Enterprise AI Gateway — PII Redaction Stream & Latency Spans */
function GatewayScene({ lang, reduced }: SceneProps) {
  const masks = [
    { raw: "3174012305890004", token: "[REDACTED_NIK_1]", label: "NIK" },
    { raw: "10.24.8.15", token: "[REDACTED_IPV4_1]", label: "IPv4" },
    { raw: "09.254.294.3-407.000", token: "[REDACTED_NPWP_1]", label: "NPWP" },
  ];

  const spans = [
    { label: "Auth", ms: 2, pct: 8, tone: "bg-[var(--text-muted)]" },
    { label: "UU PDP", ms: 4, pct: 14, tone: "bg-[var(--brand-emerald)]" },
    { label: "Cache", ms: 1, pct: 6, tone: "bg-[var(--accent)]" },
    { label: "LLM", ms: 184, pct: 72, tone: "bg-[var(--text-primary)]" },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between gap-6">
      <div className="flex items-center justify-between text-[11.5px] font-mono text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          POST /v1/chat/completions
        </span>
        <span className="tabular-nums text-[var(--status-ok)]">HTTP 200</span>
      </div>

      <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {masks.map((row, idx) => (
          <motion.div
            key={row.label}
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.28 }}
            className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-3 sm:gap-4"
          >
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {row.label}
              </span>
              <span className="block truncate font-mono text-[11.5px] text-[var(--status-danger)] line-through decoration-[var(--status-danger)]/60 sm:text-[12.5px]">
                {row.raw}
              </span>
            </div>

            {/* Animated emerald packet wire */}
            <div className="relative flex w-10 items-center justify-center sm:w-20" aria-hidden="true">
              <div className="h-[1.5px] w-full bg-[var(--accent-border)]" />
              {!reduced && (
                <motion.span
                  animate={{ x: [-16, 16] }}
                  transition={{
                    duration: 1.5,
                    delay: idx * 0.25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute h-2 w-2 rounded-full bg-[var(--accent)]"
                />
              )}
              <ArrowRight className="relative h-3 w-3 shrink-0 bg-[var(--bg-surface)] text-[var(--accent)]" />
            </div>

            <div className="min-w-0 text-right">
              <span className="inline-block max-w-full truncate rounded-[6px] bg-[var(--accent-soft)] px-2 py-1 font-mono text-[11px] font-semibold text-[var(--status-ok)] sm:text-[12px]">
                {row.token}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Latency timing span bar */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
          <span>{lang === "id" ? "Alur latensi gateway" : "Gateway span trace"}</span>
          <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
            191 ms
          </span>
        </div>

        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)]">
          {spans.map((span, idx) => (
            <motion.div
              key={span.label}
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.16 + idx * 0.08, duration: 0.4, ease: "easeOut" }}
              style={{ width: `${span.pct}%` }}
              className={`h-full origin-left ${span.tone} border-r border-[var(--bg-surface)] last:border-r-0`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
          {spans.map((span, idx) => (
            <React.Fragment key={span.label}>
              <span>
                {span.label} <strong className="text-[var(--text-primary)]">{span.ms}ms</strong>
              </span>
              {idx < spans.length - 1 && (
                <span className="text-[var(--text-muted)]" aria-hidden="true">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 2. RFP Architect — BoQ Waterfall & Tender Compliance */
function RfpScene({ lang, reduced }: SceneProps) {
  const bars = [
    {
      label: lang === "id" ? "Biaya Dasar" : "Base Cost",
      value: "Rp 1,42M",
      offset: 0,
      width: 42,
      color: "bg-[var(--text-secondary)]",
    },
    {
      label: lang === "id" ? "Implementasi" : "Services",
      value: "Rp 480jt",
      offset: 42,
      width: 15,
      color: "bg-[var(--text-muted)]",
    },
    {
      label: lang === "id" ? "Buffer Risiko" : "Risk Buffer",
      value: "Rp 190jt",
      offset: 57,
      width: 8,
      color: "bg-[var(--status-warn)]",
    },
    {
      label: lang === "id" ? "Margin Bersih" : "Net Margin",
      value: "37.4%",
      offset: 65,
      width: 35,
      color: "bg-[var(--accent)]",
    },
  ];

  const checks = ["ISO 27001", "SLA 99.95%", "TKDN 40%", "BoQ Locked"];

  return (
    <div className="flex flex-1 flex-col justify-between gap-6">
      <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <span className="block font-mono text-[11px] text-[var(--text-muted)]">
            {lang === "id" ? "Ringkasan Nilai Penawaran" : "Bid Summary Waterfall"}
          </span>
          <span className="mt-0.5 block text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)] tabular-nums">
            {lang === "id" ? "Rp 3,34 Miliar" : "IDR 3.34B"}
          </span>
        </div>
        <span className="font-mono text-[12px] font-semibold text-[var(--status-ok)] tabular-nums">
          +37.4% {lang === "id" ? "margin" : "net"}
        </span>
      </div>

      <div className="space-y-3.5">
        {bars.map((bar, idx) => (
          <div key={bar.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[var(--text-secondary)]">
                {bar.label}
              </span>
              <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                {bar.value}
              </span>
            </div>
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)]">
              <motion.div
                initial={reduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: idx * 0.1, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{ left: `${bar.offset}%`, width: `${bar.width}%` }}
                className={`absolute top-0 bottom-0 origin-left rounded-full ${bar.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-[var(--status-ok)] tabular-nums">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {lang === "id" ? "8/8 Syarat Wajib Terpenuhi" : "8/8 Mandatory Met"}
        </span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[var(--text-muted)]">
          {checks.map((item) => (
            <span key={item} className="inline-flex items-center gap-1">
              <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. AccountPilot — Multi-Agent Critique Ring & Readiness 82/100 */
function AccountScene({ lang, reduced }: SceneProps) {
  const stages = [
    {
      name: "KYC",
      detail: lang === "id" ? "Profil bisnis & berita kuartalan" : "Org signals & recent filings",
      score: "92",
    },
    {
      name: "Strategy",
      detail: lang === "id" ? "Pemetaan MEDDPICC & sponsor" : "MEDDPICC & buying committee",
      score: "78",
    },
    {
      name: "Red-Team",
      detail: lang === "id" ? "Kritik CFO atas ROI & risiko" : "CFO critique on ROI & payback",
      score: "64 → 82",
    },
    {
      name: "Revise",
      detail: lang === "id" ? "Rencana 90 hari & penawaran final" : "90-day plan & commercial brief",
      score: "82",
    },
  ];

  const [activeStep, setActiveStep] = useState(2);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stages.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [reduced, stages.length]);

  const circumference = 2 * Math.PI * 44;
  const targetOffset = circumference * (1 - 0.82);

  return (
    <div className="grid flex-1 items-center gap-6 sm:grid-cols-[148px_1fr]">
      {/* Readiness radial gauge */}
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <svg viewBox="0 0 104 104" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="52"
              cy="52"
              r="44"
              fill="none"
              stroke="var(--bg-recessed)"
              strokeWidth="7"
            />
            <motion.circle
              cx="52"
              cy="52"
              r="44"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={reduced ? { strokeDashoffset: targetOffset } : { strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: targetOffset }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-[26px] font-bold leading-none tracking-[-0.03em] text-[var(--text-primary)] tabular-nums">
              82
            </span>
            <span className="mt-1 font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums">
              / 100
            </span>
          </div>
        </div>
        <span className="text-[11.5px] font-medium text-[var(--text-secondary)]">
          {lang === "id" ? "Skor Kesiapan Akun" : "Deal Readiness"}
        </span>
      </div>

      {/* 4-stage LangGraph loop */}
      <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {stages.map((stage, idx) => {
          const isCurrent = idx === activeStep;
          return (
            <div
              key={stage.name}
              className={`flex items-center justify-between gap-3 py-2.5 px-2 transition-colors ${
                isCurrent ? "bg-[var(--accent-soft)]" : "bg-transparent"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isCurrent
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--border-strong)]"
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-[var(--text-primary)]">
                    {stage.name}
                  </span>
                  <span className="block truncate text-[11.5px] text-[var(--text-muted)]">
                    {stage.detail}
                  </span>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--status-ok)] tabular-nums">
                {stage.score}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 4. DeckArchitect — Raw SQL Table morphing into 16:9 Consulting Slide */
function DeckScene({ lang, reduced }: SceneProps) {
  const rows = [
    { region: "Jakarta", rev: "4.8B", pct: 92 },
    { region: "Jawa Barat", rev: "3.4B", pct: 66 },
    { region: "Jawa Timur", rev: "2.9B", pct: 56 },
    { region: "Sumatera", rev: "2.1B", pct: 40 },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      {/* SQL source strip */}
      <div className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-recessed)]/70 p-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
            SUM(revenue) GROUP BY region
          </span>
          <span className="text-[var(--status-ok)]">DuckDB 11ms</span>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11px] tabular-nums sm:grid-cols-4">
          {rows.map((r) => (
            <div key={r.region} className="flex items-center justify-between gap-1 text-[var(--text-secondary)]">
              <span className="truncate">{r.region}</span>
              <span className="font-semibold text-[var(--text-primary)]">{r.rev}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Transition arrow */}
      <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[var(--accent)]" aria-hidden="true">
        <span className="h-px flex-1 bg-[var(--accent-border)]" />
        <Sparkles className="h-3.5 w-3.5 shrink-0" />
        <span>16:9 PPTX</span>
        <span className="h-px flex-1 bg-[var(--accent-border)]" />
      </div>

      {/* Miniature 16:9 consulting slide */}
      <div className="rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-app)] p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] font-bold leading-snug tracking-[-0.015em] text-[var(--text-primary)] sm:text-[14px]">
              {lang === "id"
                ? "Jakarta & Jawa Barat menyumbang 62% total pendapatan kuartalan"
                : "Jakarta and West Java drive 62% of quarterly revenue"}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              {lang === "id" ? "Sumber: DuckDB SQL · Tanpa estimasi LLM" : "Source: DuckDB SQL · Zero LLM math"}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] font-semibold text-[var(--status-ok)]">
            Client-Safe
          </span>
        </div>

        <div className="mt-4 grid grid-cols-4 items-end gap-3 pt-3 border-t border-[var(--border-hairline)]">
          {rows.map((r, idx) => (
            <div key={r.region} className="flex flex-col items-center gap-1.5 min-w-0">
              <span className="font-mono text-[10px] font-semibold text-[var(--text-primary)] tabular-nums">
                {r.rev}
              </span>
              <div className="flex h-16 w-full items-end justify-center">
                <motion.div
                  initial={reduced ? false : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: idx * 0.09, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: `${Math.max(20, r.pct)}%` }}
                  className={`w-full max-w-[44px] origin-bottom rounded-t-[4px] ${
                    idx === 0 ? "bg-[var(--accent)]" : "bg-[var(--brand-emerald)]/55"
                  }`}
                />
              </div>
              <span className="w-full truncate text-center text-[10px] text-[var(--text-muted)]">
                {r.region.split(" ").pop()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5. Sarapan Kilat POS — 4-Branch Shift Ledger & Rp 0 Reconciliation */
function PosScene({ lang, reduced }: SceneProps) {
  const branches = [
    { name: "Cabang Sudirman", cash: "Rp 2.840.000", qris: "Rp 1.610.000" },
    { name: "Cabang Panam", cash: "Rp 2.120.000", qris: "Rp 1.380.000" },
    { name: "Cabang Rumbai", cash: "Rp 1.960.000", qris: "Rp 1.140.000" },
    { name: "Cabang Marpoyan", cash: "Rp 2.410.000", qris: "Rp 1.520.000" },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <div className="flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
        <span className="font-medium">
          {lang === "id" ? "Rekap Penutupan Shift Pagi" : "Morning Shift Audit"}
        </span>
        <span className="font-mono tabular-nums">4 / 4 {lang === "id" ? "Terkunci" : "Locked"}</span>
      </div>

      <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
        {branches.map((branch, idx) => (
          <motion.div
            key={branch.name}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08, duration: 0.25 }}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-2.5 text-[12.5px]"
          >
            <div className="min-w-0">
              <span className="block truncate font-semibold text-[var(--text-primary)]">
                {branch.name}
              </span>
              <span className="block font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums sm:hidden">
                {branch.cash}
              </span>
            </div>
            <span className="hidden font-mono text-[11.5px] text-[var(--text-secondary)] tabular-nums sm:inline">
              {branch.cash}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--status-ok)]">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              {lang === "id" ? "Terkunci" : "Locked"}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-[var(--bg-recessed)] px-4 py-3">
        <div>
          <span className="block text-[11px] text-[var(--text-muted)]">
            {lang === "id" ? "Rekonsiliasi laci kas" : "Cash drawer variance"}
          </span>
          <span className="font-mono text-[18px] font-bold tracking-[-0.02em] text-[var(--status-ok)] tabular-nums">
            {lang === "id" ? "Selisih Kas Rp 0" : "Cash Variance Rp 0"}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          wa.me slip ready
        </span>
      </div>
    </div>
  );
}
