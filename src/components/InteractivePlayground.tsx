"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Ban,
  CheckCircle2,
  Eye,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import type { CopyBundle, Lang } from "@/lib/i18n";
import {
  ALL_PII_ENTITIES,
  scanUuPdp,
  type PiiEntityType,
  type PiiMode,
} from "@/lib/uupdp";

interface InteractivePlaygroundProps {
  copy: CopyBundle;
  lang: Lang;
}

type SimTab = "privacy" | "finops";

const ENTITY_LABELS: Record<PiiEntityType, string> = {
  NIK: "NIK",
  NPWP: "NPWP",
  BANK_OR_CARD: "BANK / CARD",
  EMAIL: "EMAIL",
  PHONE_ID: "PHONE ID",
  IPV4: "IPV4",
  API_SECRET: "API SECRET",
};

const ENTITY_MARK_STYLE: Record<PiiEntityType, React.CSSProperties> = {
  API_SECRET: {
    color: "var(--status-danger)",
    backgroundColor: "var(--status-danger-bg)",
    borderColor: "color-mix(in srgb, var(--status-danger) 28%, transparent)",
  },
  NIK: {
    color: "var(--status-warn)",
    backgroundColor: "var(--status-warn-bg)",
    borderColor: "color-mix(in srgb, var(--status-warn) 28%, transparent)",
  },
  NPWP: {
    color: "var(--status-warn)",
    backgroundColor: "var(--status-warn-bg)",
    borderColor: "color-mix(in srgb, var(--status-warn) 28%, transparent)",
  },
  BANK_OR_CARD: {
    color: "var(--status-warn)",
    backgroundColor: "var(--status-warn-bg)",
    borderColor: "color-mix(in srgb, var(--status-warn) 28%, transparent)",
  },
  EMAIL: {
    color: "var(--status-ok)",
    backgroundColor: "var(--status-ok-bg)",
    borderColor: "color-mix(in srgb, var(--status-ok) 28%, transparent)",
  },
  PHONE_ID: {
    color: "var(--status-ok)",
    backgroundColor: "var(--status-ok-bg)",
    borderColor: "color-mix(in srgb, var(--status-ok) 28%, transparent)",
  },
  IPV4: {
    color: "var(--status-ok)",
    backgroundColor: "var(--status-ok-bg)",
    borderColor: "color-mix(in srgb, var(--status-ok) 28%, transparent)",
  },
};

function formatCompactRupiah(amount: number, lang: Lang): string {
  const abs = Math.abs(amount);
  const sep = lang === "id" ? "," : ".";
  if (abs >= 1_000_000_000) {
    const val = (amount / 1_000_000_000).toFixed(2).replace(".", sep);
    return lang === "id" ? `Rp ${val} M` : `Rp ${val}B`;
  }
  if (abs >= 1_000_000) {
    const val = (amount / 1_000_000).toFixed(1).replace(".", sep);
    return lang === "id" ? `Rp ${val} Jt` : `Rp ${val}M`;
  }
  if (abs >= 1_000) {
    const val = Math.round(amount / 1_000);
    return lang === "id" ? `Rp ${val} Rb` : `Rp ${val}K`;
  }
  return `Rp ${Math.round(amount)}`;
}

function formatAxisRupiah(value: number, lang: Lang): string {
  if (value === 0) return "0";
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1)}${lang === "id" ? "M" : "B"}`;
  }
  return `${Math.round(value / 1_000_000)}${lang === "id" ? "Jt" : "M"}`;
}

interface FinopsTooltipPayloadItem {
  name?: string;
  value?: number;
  dataKey?: string;
  color?: string;
}

interface FinopsTooltipProps {
  active?: boolean;
  label?: string;
  payload?: FinopsTooltipPayloadItem[];
  lang: Lang;
  withoutLabel: string;
  withLabel: string;
}

function FinopsTooltip({
  active,
  label,
  payload,
  lang,
  withoutLabel,
  withLabel,
}: FinopsTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const baselineItem = payload.find((item) => item.dataKey === "baseline");
  const gatewayItem = payload.find((item) => item.dataKey === "gateway");
  const baselineVal = baselineItem?.value ?? 0;
  const gatewayVal = gatewayItem?.value ?? 0;
  const diff = Math.max(0, baselineVal - gatewayVal);

  return (
    <div
      className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <div className="mb-2 font-mono text-[11px] font-medium text-[var(--text-muted)]">
        {label}
      </div>
      <div className="space-y-1.5 tabular-nums">
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--text-muted)]" />
            {withoutLabel}
          </span>
          <span className="font-mono font-medium text-[var(--text-primary)]">
            {formatCompactRupiah(baselineVal, lang)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {withLabel}
          </span>
          <span className="font-mono font-semibold text-[var(--accent)]">
            {formatCompactRupiah(gatewayVal, lang)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-6 border-t border-[var(--border-hairline)] pt-1.5">
          <span className="text-[var(--text-muted)]">
            {lang === "id" ? "Hemat kumulatif" : "Cumulative saved"}
          </span>
          <span className="font-mono font-semibold text-[var(--status-ok)]">
            {formatCompactRupiah(diff, lang)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function InteractivePlayground({ copy, lang }: InteractivePlaygroundProps) {
  const [activeTab, setActiveTab] = useState<SimTab>("privacy");
  const [activePresetId, setActivePresetId] = useState<string>(
    copy.playground.privacy.presets[0]?.id ?? "vendor"
  );
  const [policyMode, setPolicyMode] = useState<PiiMode>("auto_redact");
  const [promptText, setPromptText] = useState<string>(
    copy.playground.privacy.presets[0]?.text ?? ""
  );

  // FinOps controls
  const [requestsPerMonth, setRequestsPerMonth] = useState<number>(120000);
  const [cacheHitRate, setCacheHitRate] = useState<number>(35);
  const [smartRouting, setSmartRouting] = useState<boolean>(true);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keep preset text synchronized when switching language if user is still on an unmodified preset
  useEffect(() => {
    const preset = copy.playground.privacy.presets.find((p) => p.id === activePresetId);
    if (preset) {
      setPromptText(preset.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const scan = useMemo(
    () => scanUuPdp(promptText, policyMode, ALL_PII_ENTITIES),
    [promptText, policyMode]
  );

  const finops = useMemo(() => {
    const deepCostPerReq = 280;
    const routedCostPerReq = 98;
    const effectiveCostPerReq = smartRouting ? routedCostPerReq : deepCostPerReq;
    const baselineMonthly = requestsPerMonth * deepCostPerReq;
    const gatewayMonthly =
      requestsPerMonth * effectiveCostPerReq * (1 - cacheHitRate / 100);
    const monthlySaved = Math.max(0, baselineMonthly - gatewayMonthly);
    const annualSaved = monthlySaved * 12;
    const savedPct =
      baselineMonthly > 0 ? Math.round((monthlySaved / baselineMonthly) * 100) : 0;

    const chartData = copy.playground.finops.chartMonths.map((month, idx) => ({
      month,
      baseline: Math.round(baselineMonthly * (idx + 1)),
      gateway: Math.round(gatewayMonthly * (idx + 1)),
    }));

    return {
      baselineMonthly,
      gatewayMonthly,
      monthlySaved,
      annualSaved,
      savedPct,
      chartData,
    };
  }, [requestsPerMonth, cacheHitRate, smartRouting, copy.playground.finops.chartMonths]);

  const statusMeta = useMemo(() => {
    if (scan.total === 0) {
      return {
        label: "200 CLEAN",
        color: "var(--status-ok)",
        bg: "var(--status-ok-bg)",
        icon: CheckCircle2,
      };
    }
    if (policyMode === "hard_block") {
      return {
        label: "403 BLOCKED",
        color: "var(--status-danger)",
        bg: "var(--status-danger-bg)",
        icon: Ban,
      };
    }
    if (policyMode === "audit_only") {
      return {
        label: "200 AUDIT",
        color: "var(--status-warn)",
        bg: "var(--status-warn-bg)",
        icon: Eye,
      };
    }
    return {
      label: "200 REDACTED",
      color: "var(--status-ok)",
      bg: "var(--status-ok-bg)",
      icon: ShieldCheck,
    };
  }, [scan.total, policyMode]);

  const StatusIcon = statusMeta.icon;
  const detectedEntries = ALL_PII_ENTITIES.filter((entity) => scan.counts[entity] > 0);

  const handleSelectPreset = (id: string, text: string) => {
    setActivePresetId(id);
    setPromptText(text);
  };

  return (
    <section id="simulator" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.playground.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {copy.playground.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.playground.title}
            className="inline-flex w-fit shrink-0 items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-1"
          >
            {(
              [
                { id: "privacy" as const, label: copy.playground.tabPrivacy, icon: ShieldCheck },
                { id: "finops" as const, label: copy.playground.tabFinops, icon: SlidersHorizontal },
              ]
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sim-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                      style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.06)" }}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={1.9} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="stage-frame mt-10 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeTab === "privacy" ? (
              <motion.div
                key="privacy-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Stage Header */}
                <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] px-5 py-5 sm:px-7">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-2xl">
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {copy.playground.privacy.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                        {copy.playground.privacy.desc}
                      </p>
                    </div>
                    <div
                      className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11.5px] font-semibold tracking-tight tabular-nums"
                      style={{
                        color: statusMeta.color,
                        backgroundColor: statusMeta.bg,
                        border: `1px solid color-mix(in srgb, ${statusMeta.color} 26%, transparent)`,
                      }}
                    >
                      <StatusIcon className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>{statusMeta.label}</span>
                    </div>
                  </div>

                  {/* Presets & Policy Modes */}
                  <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      {copy.playground.privacy.presets.map((preset) => {
                        const selected = activePresetId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectPreset(preset.id, preset.text)}
                            className={`rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                              selected
                                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                                : "border-[var(--border-hairline)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[12px] text-[var(--text-muted)]">
                        {copy.playground.privacy.modeLabel}:
                      </span>
                      <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-1">
                        {copy.playground.privacy.modes.map((mode) => {
                          const isSelected = policyMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => setPolicyMode(mode.id)}
                              className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors whitespace-nowrap ${
                                isSelected
                                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                              }`}
                            >
                              {mode.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Split Editor & Live Payload */}
                <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                  <div className="flex min-w-0 flex-col p-5 sm:p-7">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="uupdp-prompt-input"
                        className="text-[12.5px] font-medium text-[var(--text-secondary)]"
                      >
                        {copy.playground.privacy.inputLabel}
                      </label>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                        {promptText.length} chars
                      </span>
                    </div>
                    <textarea
                      id="uupdp-prompt-input"
                      value={promptText}
                      onChange={(e) => {
                        setActivePresetId("");
                        setPromptText(e.target.value);
                      }}
                      rows={6}
                      spellCheck={false}
                      className="input-field min-h-[188px] w-full flex-1 resize-none p-4 font-mono text-[12.5px] leading-relaxed"
                    />
                    <div className="mt-3 flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
                      <span>UU No. 27/2022 · Client-side deterministic regex + Luhn</span>
                      <span className="font-mono tabular-nums">7 rules</span>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col bg-[var(--bg-recessed)]/55 p-5 sm:p-7">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                        {copy.playground.privacy.outputLabel}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                        {scan.total} {lang === "id" ? "temuan" : "matches"}
                      </span>
                    </div>

                    <div className="min-h-[188px] flex-1 overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-[var(--text-primary)] break-words">
                      {scan.blocked ? (
                        <div className="flex h-full flex-col justify-center gap-3 py-2">
                          <div className="flex items-start gap-2.5 text-[var(--status-danger)]">
                            <Lock className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                            <p className="font-sans text-[13px] font-medium leading-snug">
                              {copy.playground.privacy.blockedBanner}
                            </p>
                          </div>
                          <div className="text-[11.5px] text-[var(--text-muted)]">
                            {lang === "id"
                              ? "Payload tidak diteruskan ke penyedia LLM upstream. Kategori pemicu:"
                              : "Payload withheld from upstream LLM providers. Triggered categories:"}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {detectedEntries.map((entity) => (
                              <span
                                key={entity}
                                className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold tabular-nums"
                                style={ENTITY_MARK_STYLE[entity]}
                              >
                                {ENTITY_LABELS[entity]} ×{scan.counts[entity]}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {scan.total > 0 && policyMode === "audit_only" && (
                            <div
                              className="flex items-start gap-2 rounded-lg border px-2.5 py-2 font-sans text-[12px] leading-snug"
                              style={{
                                color: "var(--status-warn)",
                                backgroundColor: "var(--status-warn-bg)",
                                borderColor:
                                  "color-mix(in srgb, var(--status-warn) 25%, transparent)",
                              }}
                            >
                              <Activity className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              <span>{copy.playground.privacy.auditBanner}</span>
                            </div>
                          )}

                          {scan.total === 0 && (
                            <div
                              className="flex items-start gap-2 rounded-lg border px-2.5 py-2 font-sans text-[12px] leading-snug"
                              style={{
                                color: "var(--status-ok)",
                                backgroundColor: "var(--status-ok-bg)",
                                borderColor:
                                  "color-mix(in srgb, var(--status-ok) 25%, transparent)",
                              }}
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              <span>{copy.playground.privacy.cleanBanner}</span>
                            </div>
                          )}

                          <p className="whitespace-pre-wrap break-words">
                            {scan.sanitizedSegments.map((seg, i) =>
                              seg.entity ? (
                                <mark
                                  key={`${seg.entity}-${i}`}
                                  className="mx-0.5 inline-block rounded border px-1.5 py-0.5 text-[11px] font-semibold leading-tight break-all"
                                  style={ENTITY_MARK_STYLE[seg.entity]}
                                >
                                  {seg.text}
                                </mark>
                              ) : (
                                <span key={i}>{seg.text}</span>
                              )
                            )}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Live Entity Counter Row */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 text-[11.5px] font-medium text-[var(--text-muted)]">
                        {copy.playground.privacy.detectedLabel}:
                      </span>
                      {ALL_PII_ENTITIES.map((entity) => {
                        const count = scan.counts[entity];
                        const active = count > 0;
                        return (
                          <span
                            key={entity}
                            className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums transition-colors"
                            style={
                              active
                                ? ENTITY_MARK_STYLE[entity]
                                : {
                                    color: "var(--text-muted)",
                                    backgroundColor: "transparent",
                                    borderColor: "var(--border-hairline)",
                                  }
                            }
                          >
                            <span>{ENTITY_LABELS[entity]}</span>
                            <span className={active ? "font-bold" : "opacity-65"}>
                              {count}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="finops-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Stage Header */}
                <div className="border-b border-[var(--border-hairline)] px-5 py-5 sm:px-7">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {copy.playground.finops.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {copy.playground.finops.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                  {/* Controls Rail */}
                  <div className="flex min-w-0 flex-col justify-between gap-7 p-5 sm:p-7 lg:col-span-5">
                    <div className="space-y-6">
                      {/* Requests slider */}
                      <div>
                        <div className="mb-2.5 flex items-baseline justify-between gap-3">
                          <label
                            htmlFor="finops-requests"
                            className="text-[13px] font-medium text-[var(--text-primary)]"
                          >
                            {copy.playground.finops.requestsLabel}
                          </label>
                          <span className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                            {requestsPerMonth.toLocaleString(lang === "id" ? "id-ID" : "en-US")}
                          </span>
                        </div>
                        <input
                          id="finops-requests"
                          type="range"
                          min={10000}
                          max={500000}
                          step={5000}
                          value={requestsPerMonth}
                          onChange={(e) => setRequestsPerMonth(Number(e.target.value))}
                          className="precision-slider"
                        />
                        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                          <span>10K</span>
                          <span>250K</span>
                          <span>500K</span>
                        </div>
                      </div>

                      {/* Cache hit rate slider */}
                      <div>
                        <div className="mb-2.5 flex items-baseline justify-between gap-3">
                          <label
                            htmlFor="finops-cache"
                            className="text-[13px] font-medium text-[var(--text-primary)]"
                          >
                            {copy.playground.finops.cacheLabel}
                          </label>
                          <span className="font-mono text-sm font-semibold text-[var(--accent)] tabular-nums">
                            {cacheHitRate}%
                          </span>
                        </div>
                        <input
                          id="finops-cache"
                          type="range"
                          min={0}
                          max={60}
                          step={5}
                          value={cacheHitRate}
                          onChange={(e) => setCacheHitRate(Number(e.target.value))}
                          className="precision-slider"
                        />
                        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                          <span>0%</span>
                          <span>30%</span>
                          <span>60%</span>
                        </div>
                      </div>

                      {/* Smart Routing Toggle */}
                      <div className="border-t border-[var(--border-hairline)] pt-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-[13px] font-medium text-[var(--text-primary)]">
                              {copy.playground.finops.routingLabel}
                            </div>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                              {copy.playground.finops.routingHint}
                            </p>
                          </div>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={smartRouting}
                            aria-label={copy.playground.finops.routingLabel}
                            onClick={() => setSmartRouting((prev) => !prev)}
                            className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                              smartRouting
                                ? "border-[var(--accent-strong)] bg-[var(--accent)]"
                                : "border-[var(--border-strong)] bg-[var(--bg-recessed)]"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
                                smartRouting ? "translate-x-[22px]" : "translate-x-[3px]"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    <p className="border-t border-[var(--border-hairline)] pt-4 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                      {copy.playground.finops.assumptionNote}
                    </p>
                  </div>

                  {/* Readouts + AreaChart */}
                  <div className="flex min-w-0 flex-col bg-[var(--bg-recessed)]/45 p-5 sm:p-7 lg:col-span-7">
                    <div className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--border-hairline)]">
                      <div className="sm:pr-5">
                        <div className="text-[12px] text-[var(--text-muted)]">
                          {copy.playground.finops.monthlySpendLabel}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums">
                          {formatCompactRupiah(finops.gatewayMonthly, lang)}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)] line-through tabular-nums">
                          {formatCompactRupiah(finops.baselineMonthly, lang)}
                        </div>
                      </div>

                      <div className="sm:px-5">
                        <div className="text-[12px] text-[var(--text-muted)]">
                          {copy.playground.finops.annualSavedLabel}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[var(--accent)] tabular-nums">
                          {formatCompactRupiah(finops.annualSaved, lang)}
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--text-secondary)] tabular-nums">
                          {formatCompactRupiah(finops.monthlySaved, lang)} /{" "}
                          {lang === "id" ? "bln" : "mo"}
                        </div>
                      </div>

                      <div className="sm:pl-5">
                        <div className="text-[12px] text-[var(--text-muted)]">
                          {copy.playground.finops.savedPctLabel}
                        </div>
                        <div className="mt-1 font-mono text-2xl font-semibold tracking-tight text-[var(--status-ok)] tabular-nums">
                          -{finops.savedPct}%
                        </div>
                        <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                          {smartRouting
                            ? "Router + Cache"
                            : lang === "id"
                              ? "Cache saja"
                              : "Cache only"}
                        </div>
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="mt-5 mb-2 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <span className="font-medium text-[var(--text-secondary)]">
                        {lang === "id"
                          ? "Proyeksi belanja kumulatif 6 bulan"
                          : "6-month cumulative spend projection"}
                      </span>
                      <div className="flex items-center gap-4 text-[11.5px] text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-0.5 w-4 bg-[var(--text-muted)]" />
                          {copy.playground.finops.withoutLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-0.5 w-4 bg-[var(--accent)]" />
                          {copy.playground.finops.withLabel}
                        </span>
                      </div>
                    </div>

                    <div className="h-[250px] w-full min-w-0">
                      {mounted ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={finops.chartData}
                            margin={{ top: 10, right: 8, left: -6, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient id="finakoBaselineGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--text-muted)" stopOpacity={0.14} />
                                <stop offset="100%" stopColor="var(--text-muted)" stopOpacity={0.01} />
                              </linearGradient>
                              <linearGradient id="finakoGatewayGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.22} />
                                <stop offset="100%" stopColor="var(--accent)" stopOpacity={0.01} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              vertical={false}
                              stroke="var(--border-hairline)"
                            />
                            <XAxis
                              dataKey="month"
                              axisLine={false}
                              tickLine={false}
                              tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                              dy={6}
                            />
                            <YAxis
                              axisLine={false}
                              tickLine={false}
                              width={52}
                              tickFormatter={(val: number) => formatAxisRupiah(val, lang)}
                              tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                            />
                            <Tooltip
                              content={
                                <FinopsTooltip
                                  lang={lang}
                                  withoutLabel={copy.playground.finops.withoutLabel}
                                  withLabel={copy.playground.finops.withLabel}
                                />
                              }
                            />
                            <Area
                              type="monotone"
                              dataKey="baseline"
                              stroke="var(--text-muted)"
                              strokeWidth={1.75}
                              strokeDasharray="4 4"
                              fill="url(#finakoBaselineGrad)"
                              isAnimationActive={true}
                              animationDuration={450}
                            />
                            <Area
                              type="monotone"
                              dataKey="gateway"
                              stroke="var(--accent)"
                              strokeWidth={2.25}
                              fill="url(#finakoGatewayGrad)"
                              isAnimationActive={true}
                              animationDuration={450}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full w-full rounded-lg bg-[var(--bg-recessed)]" />
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
