"use client";

import React, { useEffect, useRef, useState } from "react";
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
  Check,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Presentation,
  ShieldCheck,
} from "lucide-react";
import type { CopyBundle, SuiteAppCopy } from "@/lib/i18n";
import { SpeedLineAccent } from "@/components/FinakoLogo";

interface SuiteShowcaseProps {
  copy: CopyBundle;
}

type AppId = SuiteAppCopy["id"];

const GATEWAY_DAILY_SPEND = [
  { day: "D1", spend: 410 },
  { day: "D2", spend: 380 },
  { day: "D3", spend: 495 },
  { day: "D4", spend: 440 },
  { day: "D5", spend: 320 },
  { day: "D6", spend: 285 },
  { day: "D7", spend: 360 },
  { day: "D8", spend: 470 },
  { day: "D9", spend: 415 },
  { day: "D10", spend: 390 },
  { day: "D11", spend: 350 },
  { day: "D12", spend: 425 },
  { day: "D13", spend: 375 },
  { day: "D14", spend: 340 },
];

const DECK_REVENUE_SERIES = [
  { region: "Jawa", val: 48.2 },
  { region: "Sumatra", val: 31.6 },
  { region: "Kalimantan", val: 19.4 },
  { region: "Sulawesi", val: 14.8 },
];

interface MiniTooltipProps {
  active?: boolean;
  label?: string;
  payload?: Array<{ value?: number }>;
  suffix: string;
}

function MiniBarTooltip({ active, label, payload, suffix }: MiniTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div
      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)] tabular-nums"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <span className="mr-2 text-[var(--text-muted)]">{label}</span>
      <span className="font-semibold text-[var(--accent)]">
        {payload[0]?.value} {suffix}
      </span>
    </div>
  );
}

function GatewayPreview({ isId, mounted }: { isId: boolean; mounted: boolean }) {
  const keys = [
    { app: "RFP Architect", used: 4.8, cap: 8.0 },
    { app: "AccountPilot", used: 3.1, cap: 6.0 },
    { app: "DeckArchitect", used: 2.4, cap: 5.0 },
    { app: "Internal SDK", used: 1.9, cap: 4.0 },
  ];

  return (
    <div className="space-y-5 p-5 sm:p-6">
      <div className="grid grid-cols-3 gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {isId ? "Belanja 14 Hari" : "14-Day Spend"}
          </div>
          <div className="mt-0.5 font-mono text-lg font-semibold text-[var(--text-primary)] tabular-nums">
            {isId ? "Rp 5,45 Jt" : "Rp 5.45M"}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {isId ? "Cache Hit" : "Cache Hit"}
          </div>
          <div className="mt-0.5 font-mono text-lg font-semibold text-[var(--accent)] tabular-nums">
            38.4%
          </div>
        </div>
        <div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {isId ? "PII Tersensor" : "PII Masked"}
          </div>
          <div className="mt-0.5 font-mono text-lg font-semibold text-[var(--status-warn)] tabular-nums">
            1,248
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-[11.5px]">
          <span className="font-medium text-[var(--text-secondary)]">
            {isId ? "Tren Biaya Harian (Rp Ribu)" : "Daily Spend Trend (Rp K)"}
          </span>
          <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
            gateway-auto
          </span>
        </div>
        <div className="h-[132px] w-full min-w-0">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={GATEWAY_DAILY_SPEND} margin={{ top: 4, right: 2, left: -24, bottom: 0 }}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  interval={2}
                  tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                />
                <Tooltip
                  cursor={{ fill: "var(--bg-recessed)" }}
                  content={<MiniBarTooltip suffix={isId ? "Rb" : "K"} />}
                />
                <Bar dataKey="spend" radius={[4, 4, 0, 0]} maxBarSize={18}>
                  {GATEWAY_DAILY_SPEND.map((entry, idx) => (
                    <Cell
                      key={entry.day}
                      fill={idx === 2 ? "var(--status-warn)" : "var(--accent)"}
                      fillOpacity={idx === 2 ? 0.85 : 0.78}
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

      <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
        <div className="flex items-center justify-between text-[11.5px] font-medium text-[var(--text-secondary)]">
          <span>{isId ? "Kuota Virtual Key per Aplikasi" : "Virtual Key Budget Caps"}</span>
          <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
            {isId ? "Bln ini" : "MTD"}
          </span>
        </div>
        {keys.map((k) => {
          const pct = Math.round((k.used / k.cap) * 100);
          return (
            <div key={k.app} className="space-y-1">
              <div className="flex items-center justify-between text-[11.5px]">
                <span className="text-[var(--text-primary)]">{k.app}</span>
                <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                  {k.used.toFixed(1)} / {k.cap.toFixed(1)} {isId ? "Jt" : "M"} ({pct}%)
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)]">
                <div
                  className="h-full rounded-full bg-[var(--accent)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[10.5px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5 text-[var(--status-ok)]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Failover: Vertex → Gemini → OpenAI
        </span>
        <span>SQLite WAL · TTL 24h</span>
      </div>
    </div>
  );
}

function RfpPreview({ isId }: { isId: boolean }) {
  const rows = [
    {
      req: isId ? "Enkripsi AES-256 & RLS tenant" : "AES-256 encryption & tenant RLS",
      clause: "TOR 4.2",
      status: isId ? "Patuh" : "Compliant",
      tone: "ok" as const,
    },
    {
      req: isId ? "Integrasi SSO SAML 2.0 / OIDC" : "SAML 2.0 / OIDC SSO integration",
      clause: "TOR 5.1",
      status: isId ? "Patuh" : "Compliant",
      tone: "ok" as const,
    },
    {
      req: isId ? "Residency data region Jakarta" : "Jakarta data residency option",
      clause: "KAK 3.4",
      status: isId ? "Parsial" : "Partial",
      tone: "warn" as const,
    },
    {
      req: isId ? "SLA failover < 30 detik" : "Failover SLA < 30 seconds",
      clause: "SLA 2.1",
      status: isId ? "Klarifikasi" : "Clarify",
      tone: "muted" as const,
    },
  ];

  return (
    <div className="space-y-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {isId ? "Paket Tender Aktif" : "Active Tender Package"}
          </div>
          <div className="mt-0.5 text-[14.5px] font-semibold text-[var(--text-primary)]">
            {isId ? "Modernisasi Core Network 20 Cabang" : "20-Branch Core Network Modernization"}
          </div>
        </div>
        <span
          className="rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums"
          style={{
            color: "var(--status-ok)",
            backgroundColor: "var(--status-ok-bg)",
          }}
        >
          92% Fit
        </span>
      </div>

      {/* Compliance Matrix */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] text-left text-[12px]">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] text-[10.5px] font-medium text-[var(--text-muted)]">
              <th className="pb-2 pr-3 font-medium">
                {isId ? "Persyaratan" : "Requirement"}
              </th>
              <th className="pb-2 pr-3 font-mono font-medium">
                {isId ? "Pasal" : "Clause"}
              </th>
              <th className="pb-2 text-right font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {rows.map((r) => (
              <tr key={r.clause}>
                <td className="py-2.5 pr-3 text-[var(--text-primary)]">{r.req}</td>
                <td className="py-2.5 pr-3 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                  {r.clause}
                </td>
                <td className="py-2.5 text-right whitespace-nowrap">
                  <span
                    className="inline-flex rounded-md px-2 py-0.5 font-mono text-[10.5px] font-medium"
                    style={
                      r.tone === "ok"
                        ? { color: "var(--status-ok)", backgroundColor: "var(--status-ok-bg)" }
                        : r.tone === "warn"
                          ? {
                              color: "var(--status-warn)",
                              backgroundColor: "var(--status-warn-bg)",
                            }
                          : {
                              color: "var(--text-secondary)",
                              backgroundColor: "var(--bg-recessed)",
                            }
                    }
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BoQ Margin Guardrail */}
      <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[12px] font-medium text-[var(--text-secondary)]">
            {isId ? "Guardrail Margin BoQ Deterministik" : "Deterministic BoQ Margin Guardrail"}
          </span>
          <span className="font-mono text-[12px] font-semibold text-[var(--accent)] tabular-nums">
            {isId ? "Margin Kotor 37,4%" : "Gross Margin 37.4%"}
          </span>
        </div>

        <div className="relative h-3 w-full overflow-hidden rounded-full bg-[var(--bg-recessed)]">
          <div
            className="absolute inset-y-0 left-0 bg-[var(--text-muted)]/45"
            style={{ width: "62.6%" }}
          />
          <div
            className="absolute inset-y-0 bg-[var(--accent)]"
            style={{ left: "62.6%", width: "37.4%" }}
          />
          {/* Minimum margin floor marker at 28% margin (= 72% cost) */}
          <div
            className="absolute inset-y-0 w-0.5 bg-[var(--text-primary)]"
            style={{ left: "72%" }}
            title="Minimum 28% margin floor"
          />
        </div>

        <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)] tabular-nums">
          <span>{isId ? "Modal 62,6% (Rp 2,18 M)" : "Cost 62.6% (Rp 2.18B)"}</span>
          <span>Floor 28%</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[10.5px] text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2 py-0.5">
          <FileSpreadsheet className="h-3 w-3 text-[var(--accent)]" />
          Proposal.pptx
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2 py-0.5">
          BidBrief.pdf
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2 py-0.5">
          BoQ_Checked.xlsx
        </span>
      </div>
    </div>
  );
}

function AccountPreview({ isId }: { isId: boolean }) {
  const meddpicc = [
    { label: "Metrics", score: 88 },
    { label: "Economic Buyer", score: 75 },
    { label: "Decision Criteria", score: 84 },
    { label: "Decision Process", score: 78 },
    { label: "Paper Process", score: 72 },
    { label: "Identify Pain", score: 92 },
    { label: "Champion", score: 86 },
  ];

  const phases = [
    {
      span: "D1–30",
      title: isId ? "KYC & Validasi Sponsor" : "KYC & Sponsor Validation",
      pct: 100,
    },
    {
      span: "D31–60",
      title: isId ? "Workshop CFO & Red-Team" : "CFO Workshop & Red-Team",
      pct: 68,
    },
    {
      span: "D61–90",
      title: isId ? "Deal Desk & Pilot 1 Unit" : "Deal Desk & Unit Pilot",
      pct: 25,
    },
  ];

  return (
    <div className="space-y-5 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {isId ? "Skor Kesiapan Kesepakatan" : "Deal Readiness Score"}
          </div>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono text-2xl font-semibold text-[var(--text-primary)] tabular-nums">
              82
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">/ 100</span>
            <span
              className="ml-1 rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold"
              style={{
                color: "var(--status-ok)",
                backgroundColor: "var(--status-ok-bg)",
              }}
            >
              {isId ? "Revisi #2 Lulus" : "Rev #2 Passed"}
            </span>
          </div>
        </div>
        <GitBranch className="mt-1 h-4 w-4 text-[var(--accent)]" strokeWidth={1.8} />
      </div>

      {/* MEDDPICC horizontal bars */}
      <div className="space-y-2">
        <div className="text-[11.5px] font-medium text-[var(--text-secondary)]">
          MEDDPICC Qualification
        </div>
        {meddpicc.map((item) => (
          <div key={item.label} className="grid grid-cols-[120px_1fr_34px] items-center gap-3 text-[11.5px]">
            <span className="truncate text-[var(--text-secondary)]">{item.label}</span>
            <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-recessed)]">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${item.score}%`,
                  backgroundColor: item.score >= 80 ? "var(--accent)" : "var(--status-warn)",
                }}
              />
            </div>
            <span className="text-right font-mono text-[11px] font-medium text-[var(--text-primary)] tabular-nums">
              {item.score}
            </span>
          </div>
        ))}
      </div>

      {/* 90-Day Timeline */}
      <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
        <div className="text-[11.5px] font-medium text-[var(--text-secondary)]">
          {isId ? "Peta Eksekusi 90 Hari" : "90-Day Execution Timeline"}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {phases.map((p) => (
            <div key={p.span} className="space-y-1.5">
              <div className="font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                {p.span}
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-recessed)]">
                <div
                  className="h-full rounded-full bg-[var(--accent)]"
                  style={{ width: `${p.pct}%` }}
                />
              </div>
              <div className="text-[11px] leading-snug text-[var(--text-secondary)]">
                {p.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--border-hairline)] pt-3 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
        <span className="font-mono font-semibold text-[var(--status-warn)]">Red-Team:</span>{" "}
        {isId
          ? "Tambahkan proyeksi payback CFO < 9 bulan sebelum masuk tahap Paper Process."
          : "Attach CFO < 9-month payback proof before entering Paper Process."}
      </div>
    </div>
  );
}

function DeckPreview({ isId, mounted }: { isId: boolean; mounted: boolean }) {
  return (
    <div className="p-5 sm:p-6">
      {/* Authentic 16:9 consulting slide canvas */}
      <div className="flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-app)] p-4 sm:p-5">
        {/* Slide Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-2.5">
          <div className="min-w-0">
            <h4 className="text-[13px] font-semibold leading-snug text-[var(--text-primary)] sm:text-[14.5px]">
              {isId
                ? "Jawa & Sumatra menyumbang 70% pendapatan Q4, naik +18% YoY"
                : "Java & Sumatra drove 70% of Q4 revenue, up +18% YoY"}
            </h4>
            <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
              {isId
                ? "Agregasi langsung DuckDB SQL · 142.800 baris transaksi"
                : "Direct DuckDB SQL aggregation · 142,800 transaction rows"}
            </p>
          </div>
          <span className="shrink-0 rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--accent)]">
            Client-Safe
          </span>
        </div>

        {/* Slide Body */}
        <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-4 py-3">
          <div className="col-span-7 h-full min-h-[110px] min-w-0">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={DECK_REVENUE_SERIES}
                  margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
                >
                  <XAxis
                    dataKey="region"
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
                    content={<MiniBarTooltip suffix={isId ? "M" : "B"} />}
                  />
                  <Bar dataKey="val" radius={[4, 4, 0, 0]} maxBarSize={32}>
                    {DECK_REVENUE_SERIES.map((d, i) => (
                      <Cell
                        key={d.region}
                        fill={i === 0 ? "var(--accent)" : i === 1 ? "var(--brand-emerald)" : "var(--text-muted)"}
                        fillOpacity={i < 2 ? 0.92 : 0.45}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full rounded-md bg-[var(--bg-recessed)]" />
            )}
          </div>

          <div className="col-span-5 space-y-2.5 border-l border-[var(--border-hairline)] pl-3.5">
            <div>
              <div className="font-mono text-lg font-semibold text-[var(--text-primary)] tabular-nums sm:text-xl">
                {isId ? "Rp 114,0 M" : "Rp 114.0B"}
              </div>
              <div className="text-[10.5px] text-[var(--text-muted)]">
                {isId ? "Total Q4 terverifikasi" : "Verified Q4 total"}
              </div>
            </div>
            <div className="space-y-1.5 text-[10.5px] leading-snug text-[var(--text-secondary)]">
              <div className="flex items-start gap-1.5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>
                  {isId
                    ? "Baris grand total otomatis dihapus saat parsing."
                    : "Grand-total rows auto-stripped on ingest."}
                </span>
              </div>
              <div className="flex items-start gap-1.5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-emerald)]" />
                <span>
                  {isId
                    ? "Tata letak native editable .pptx."
                    : "Native editable .pptx geometry."}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 font-mono text-[9.5px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3 w-3 text-[var(--accent)]" />
            DuckDB SQL Verified
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Presentation className="h-3 w-3" />
            Slide 4 / 12
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)]">
        <span>
          {isId
            ? "17 tata letak konsultan · Kloning Master PPTX DNA"
            : "17 consulting layouts · Master PPTX DNA cloning"}
        </span>
        <span className="font-mono text-[10.5px] text-[var(--accent)]">
          PPTX · PDF · HTML
        </span>
      </div>
    </div>
  );
}

function PreviewStage({
  app,
  isId,
  mounted,
}: {
  app: SuiteAppCopy;
  isId: boolean;
  mounted: boolean;
}) {
  return (
    <div>
      {/* Stage Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-recessed)]/60 px-5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SpeedLineAccent className="h-2.5 w-9 shrink-0" />
          <span className="truncate font-mono text-[11.5px] font-medium text-[var(--text-primary)]">
            {app.demoLabel}
          </span>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums"
          style={{
            color: "var(--status-ok)",
            backgroundColor: "var(--status-ok-bg)",
          }}
        >
          {app.tests}
        </span>
      </div>

      {app.id === "gateway" && <GatewayPreview isId={isId} mounted={mounted} />}
      {app.id === "rfp" && <RfpPreview isId={isId} />}
      {app.id === "account" && <AccountPreview isId={isId} />}
      {app.id === "deck" && <DeckPreview isId={isId} mounted={mounted} />}
    </div>
  );
}

export function SuiteShowcase({ copy }: SuiteShowcaseProps) {
  const apps = copy.showcase.apps;
  const isId = copy.meta.langLabel === "ID";
  const [activeId, setActiveId] = useState<AppId>(apps[0]?.id ?? "gateway");
  const [mounted, setMounted] = useState(false);
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top) {
          const id = top.target.getAttribute("data-app-id") as AppId | null;
          if (id) setActiveId(id);
        }
      },
      {
        rootMargin: "-28% 0px -42% 0px",
        threshold: [0.2, 0.45, 0.7],
      }
    );

    Object.values(chapterRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [apps]);

  const activeApp = apps.find((a) => a.id === activeId) ?? apps[0];

  const handleSelectChapter = (id: AppId) => {
    setActiveId(id);
  };

  return (
    <section id="systems" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {copy.showcase.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {copy.showcase.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left narrative chapters */}
          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] lg:col-span-5">
            {apps.map((app) => {
              const isActive = app.id === activeId;
              return (
                <article
                  key={app.id}
                  data-app-id={app.id}
                  ref={(el) => {
                    chapterRefs.current[app.id] = el;
                  }}
                  onClick={() => handleSelectChapter(app.id)}
                  className={`relative cursor-pointer py-8 pl-5 transition-opacity lg:py-10 ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                >
                  {/* Crisp left active accent rule */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-8 bottom-8 w-0.5 rounded-full transition-colors ${
                      isActive ? "bg-[var(--accent)]" : "bg-transparent"
                    }`}
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {app.name}
                    </h3>
                    <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
                      {app.version}
                    </span>
                    <span className="ml-auto font-mono text-[10.5px] font-semibold text-[var(--status-ok)] tabular-nums">
                      {app.tests}
                    </span>
                  </div>

                  <div className="mt-1 text-[13px] font-medium text-[var(--accent)]">
                    {app.tag}
                  </div>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                    {app.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {app.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[var(--text-primary)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Inline metrics strip */}
                  <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] py-3">
                    {app.metrics.map((m, idx) => (
                      <div
                        key={m.label}
                        className={
                          idx === 0 ? "pr-3" : idx === 1 ? "px-3" : "pl-3"
                        }
                      >
                        <div className="font-mono text-[13.5px] font-semibold text-[var(--text-primary)] tabular-nums">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 font-mono text-[11.5px] text-[var(--text-muted)]">
                    {app.outputs}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={app.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="btn-primary"
                    >
                      <span>{copy.showcase.openLive}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </a>
                    <a
                      href={app.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="btn-secondary"
                    >
                      <Code2 className="h-4 w-4" strokeWidth={1.9} />
                      <span>{copy.showcase.viewRepo}</span>
                    </a>
                  </div>

                  {/* Mobile inline preview for active chapter */}
                  <div className="lg:hidden">
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key={`mobile-${app.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="stage-frame mt-6 overflow-hidden">
                            <PreviewStage app={app} isId={isId} mounted={mounted} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right sticky preview stage (desktop) */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {apps.map((app) => {
                  const selected = app.id === activeId;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => handleSelectChapter(app.id)}
                      className={`relative rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
                        selected
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="showcase-stage-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                        />
                      )}
                      <span className="relative z-10">{app.name}</span>
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {copy.showcase.testsLabel}
              </span>
            </div>

            <div className="stage-frame overflow-hidden">
              <AnimatePresence mode="wait">
                {activeApp && (
                  <motion.div
                    key={activeApp.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <PreviewStage app={activeApp} isId={isId} mounted={mounted} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
