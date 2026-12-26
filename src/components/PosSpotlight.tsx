"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Lock,
  MessageCircle,
  Store,
} from "lucide-react";
import type { CopyBundle, Lang } from "@/lib/i18n";

interface PosSpotlightProps {
  copy: CopyBundle;
  lang: Lang;
}

type PosMode = "staff" | "owner";

const BRANCH_DATA = [
  { name: "Sudirman", revenue: 4.8 },
  { name: "Panam", revenue: 3.9 },
  { name: "Rumbai", revenue: 3.2 },
  { name: "Marpoyan", revenue: 2.9 },
];

interface BranchTooltipProps {
  active?: boolean;
  label?: string;
  payload?: Array<{ value?: number }>;
  lang: Lang;
}

function BranchTooltip({ active, label, payload, lang }: BranchTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const val = payload[0]?.value ?? 0;
  const formatted = lang === "id" ? `Rp ${String(val).replace(".", ",")} Jt` : `Rp ${val}M`;
  return (
    <div
      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] tabular-nums"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <div className="text-[var(--text-muted)]">{label}</div>
      <div className="font-semibold text-[var(--accent)]">{formatted}</div>
    </div>
  );
}

export function PosSpotlight({ copy, lang }: PosSpotlightProps) {
  const [mode, setMode] = useState<PosMode>("staff");
  const [slipSent, setSlipSent] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isId = lang === "id";

  const drawerRows = [
    {
      label: isId ? "Kas Awal" : "Opening Cash",
      value: isId ? "Rp 300.000" : "Rp 300,000",
      tone: "default" as const,
    },
    {
      label: isId ? "Penjualan Tunai" : "Cash Sales",
      value: isId ? "+ Rp 1.840.000" : "+ Rp 1,840,000",
      tone: "ok" as const,
    },
    {
      label: isId ? "QRIS (Non-Laci)" : "QRIS (Digital)",
      value: isId ? "Rp 1.120.000" : "Rp 1,120,000",
      tone: "muted" as const,
    },
    {
      label: isId ? "Bayar Penitip" : "Consignor Payouts",
      value: isId ? "− Rp 1.415.000" : "− Rp 1,415,000",
      tone: "default" as const,
    },
    {
      label: isId ? "Kas Keluar" : "Petty Cash",
      value: isId ? "− Rp 45.000" : "− Rp 45,000",
      tone: "default" as const,
    },
  ];

  const handleSendSlip = () => {
    setSlipSent(true);
    window.setTimeout(() => setSlipSent(false), 2600);
  };

  return (
    <section className="border-y border-[var(--border-hairline)] bg-[var(--bg-recessed)] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.pos.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {copy.pos.subtitle}
            </p>

            {/* 3 bold tabular highlights */}
            <div className="mt-8 grid grid-cols-3 divide-x divide-[var(--border-strong)] border-y border-[var(--border-hairline)] py-5">
              {copy.pos.highlights.map((h, i) => (
                <div
                  key={h.label}
                  className={i === 0 ? "pr-4" : i === 1 ? "px-4" : "pl-4"}
                >
                  <div className="font-mono text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums sm:text-3xl">
                    {h.value}
                  </div>
                  <div className="mt-1 text-[12px] text-[var(--text-secondary)]">
                    {h.label}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-7 space-y-3">
              {copy.pos.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[var(--text-primary)]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                    strokeWidth={2}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={copy.pos.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>{copy.pos.openLive}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
              <a
                href={copy.pos.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Code2 className="h-4 w-4" strokeWidth={1.9} />
                <span>{copy.pos.viewRepo}</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Mobile Device Frame */}
          <div className="flex flex-col items-center lg:col-span-6">
            {/* Mode Switcher above device */}
            <div
              role="tablist"
              aria-label="POS view mode"
              className="mb-4 inline-flex items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
            >
              {(
                [
                  { id: "staff" as const, label: copy.pos.modeStaff, icon: Store },
                  { id: "owner" as const, label: copy.pos.modeOwner, icon: BarChart3 },
                ]
              ).map((tab) => {
                const Icon = tab.icon;
                const active = mode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMode(tab.id)}
                    className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pos-mode"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={1.9} />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Phone Bezel */}
            <div
              className="mx-auto w-full max-w-[330px] overflow-hidden rounded-[36px] border-[6px] border-[#1f2022] bg-[var(--bg-surface)] ring-1 ring-[var(--border-strong)]"
              style={{ boxShadow: "var(--stage-shadow)" }}
            >
              {/* Status / Notch bar */}
              <div className="flex items-center justify-between px-6 pt-3 pb-2 font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums">
                <span>07:42</span>
                <span className="h-4 w-20 rounded-full bg-[#1f2022]" aria-hidden="true" />
                <span>4G · 94%</span>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-3">
                <div>
                  <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                    Sarapan Kilat POS
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)]">
                    {mode === "staff"
                      ? isId
                        ? "Cabang Sudirman · Kasir"
                        : "Sudirman Branch · Cashier"
                      : isId
                        ? "Konsolidasi 4 Cabang"
                        : "4-Branch Consolidation"}
                  </div>
                </div>
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                  style={{
                    color: "var(--status-ok)",
                    backgroundColor: "var(--status-ok-bg)",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]" />
                  {mode === "staff"
                    ? isId
                      ? "Terkunci"
                      : "Locked"
                    : "LIVE"}
                </span>
              </div>

              {/* Dynamic Screen Body */}
              <div className="min-h-[372px] p-4">
                <AnimatePresence mode="wait">
                  {mode === "staff" ? (
                    <motion.div
                      key="pos-staff"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between rounded-lg bg-[var(--bg-recessed)] px-3 py-2 text-[11.5px]">
                        <span className="font-medium text-[var(--text-primary)]">
                          {isId ? "Terkunci · Shift Pagi" : "Locked · Morning Shift"}
                        </span>
                        <span className="font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums">
                          06:00–11:00
                        </span>
                      </div>

                      <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                        {drawerRows.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between py-2.5 text-[12px]"
                          >
                            <span
                              className={
                                row.tone === "muted"
                                  ? "text-[var(--text-muted)]"
                                  : "text-[var(--text-secondary)]"
                              }
                            >
                              {row.label}
                            </span>
                            <span
                              className={`font-mono font-medium tabular-nums ${
                                row.tone === "ok"
                                  ? "text-[var(--accent)]"
                                  : row.tone === "muted"
                                    ? "text-[var(--text-muted)]"
                                    : "text-[var(--text-primary)]"
                              }`}
                            >
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Reconciliation Outcome */}
                      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                        <div>
                          <div className="text-[11px] text-[var(--text-muted)]">
                            {isId ? "Uang Fisik Laci" : "Physical Drawer Cash"}
                          </div>
                          <div className="font-mono text-base font-semibold text-[var(--text-primary)] tabular-nums">
                            {isId ? "Rp 680.000" : "Rp 680,000"}
                          </div>
                        </div>
                        <span
                          className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums"
                          style={{
                            color: "var(--status-ok)",
                            backgroundColor: "var(--status-ok-bg)",
                          }}
                        >
                          {isId ? "Selisih Rp 0" : "Variance Rp 0"}
                        </span>
                      </div>

                      {/* Locked margin notice */}
                      <div className="flex items-start gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-recessed)]/75 px-3 py-2.5 text-[11.5px] leading-snug text-[var(--text-secondary)]">
                        <Lock
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
                          strokeWidth={2}
                        />
                        <span>
                          {isId
                            ? "Margin Owner & omzet lintas cabang disembunyikan di akun Kasir."
                            : "Owner margin and cross-branch revenue stay hidden in Cashier role."}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pos-owner"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      {/* KPI Strip */}
                      <div className="grid grid-cols-2 divide-x divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] pb-3.5">
                        <div className="pr-3">
                          <div className="text-[10.5px] text-[var(--text-muted)]">
                            {isId ? "Omzet Hari Ini" : "Today Revenue"}
                          </div>
                          <div className="mt-0.5 font-mono text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                            {isId ? "Rp 14,8 Jt" : "Rp 14.8M"}
                          </div>
                        </div>
                        <div className="pl-3">
                          <div className="text-[10.5px] text-[var(--text-muted)]">
                            {isId ? "Margin Bersih" : "Net Margin"}
                          </div>
                          <div className="mt-0.5 font-mono text-xl font-semibold text-[var(--accent)] tabular-nums">
                            {isId ? "24,6%" : "24.6%"}
                          </div>
                        </div>
                      </div>

                      {/* 4-Branch Recharts Bar Chart */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-[11px]">
                          <span className="font-medium text-[var(--text-secondary)]">
                            {isId ? "Performa 4 Cabang (Jt)" : "4-Branch Revenue (M)"}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {isId ? "Pagi ini" : "This AM"}
                          </span>
                        </div>
                        <div className="h-[148px] w-full min-w-0">
                          {mounted ? (
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart
                                data={BRANCH_DATA}
                                margin={{ top: 6, right: 2, left: -26, bottom: 0 }}
                              >
                                <XAxis
                                  dataKey="name"
                                  axisLine={false}
                                  tickLine={false}
                                  tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                                />
                                <YAxis
                                  axisLine={false}
                                  tickLine={false}
                                  tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                                />
                                <Tooltip
                                  cursor={{ fill: "var(--bg-recessed)" }}
                                  content={<BranchTooltip lang={lang} />}
                                />
                                <Bar dataKey="revenue" radius={[5, 5, 0, 0]} maxBarSize={32}>
                                  {BRANCH_DATA.map((b, i) => (
                                    <Cell
                                      key={b.name}
                                      fill={i === 0 ? "var(--accent)" : "var(--brand-emerald)"}
                                      fillOpacity={i === 0 ? 1 : 0.62}
                                    />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          ) : (
                            <div className="h-full w-full rounded-md bg-[var(--bg-recessed)]" />
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-[11.5px]">
                        <span className="text-[var(--text-secondary)]">
                          {isId ? "Rekap Penitip" : "Consignor Payouts"}
                        </span>
                        <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                          {isId ? "124 siap kirim" : "124 ready"}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleSendSlip}
                        className="btn-primary w-full py-2.5 text-[12.5px]"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={2} />
                        <span>
                          {slipSent
                            ? isId
                              ? "Slip WA (Simulasi) Terkirim"
                              : "WA Slip Preview Ready"
                            : lang === "id"
                              ? "Slip WhatsApp 1 Klik"
                              : "1-Click WhatsApp Slip"}
                        </span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Home indicator */}
              <div className="flex justify-center pb-2.5 pt-1">
                <span className="h-1 w-24 rounded-full bg-[var(--border-strong)]" />
              </div>
            </div>

            <p className="mt-4 max-w-[330px] text-center text-[12.5px] leading-relaxed text-[var(--text-muted)]">
              {mode === "staff" ? copy.pos.staffNote : copy.pos.ownerNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
