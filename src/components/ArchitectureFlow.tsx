"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Cloud,
  Cpu,
  Database,
  FileText,
  Layers,
  MousePointerClick,
  Presentation,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { CopyBundle } from "@/lib/i18n";

type NodeId = "rfp" | "account" | "deck" | "gateway" | "supabase" | "llms";

interface ArchitectureFlowProps {
  copy: CopyBundle;
}

interface NodeMeta {
  id: NodeId;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sublabel: string;
}

const NODE_LAYOUT: NodeMeta[] = [
  {
    id: "rfp",
    x: 36,
    y: 28,
    w: 220,
    h: 74,
    label: "RFP Architect",
    sublabel: "v6.0 · Pre-Sales",
  },
  {
    id: "account",
    x: 36,
    y: 126,
    w: 220,
    h: 74,
    label: "AccountPilot",
    sublabel: "v4.5 · LangGraph",
  },
  {
    id: "deck",
    x: 36,
    y: 224,
    w: 220,
    h: 74,
    label: "DeckArchitect",
    sublabel: "v3.0 · DuckDB SQL",
  },
  {
    id: "gateway",
    x: 334,
    y: 94,
    w: 252,
    h: 138,
    label: "Enterprise AI Gateway",
    sublabel: "v1.0 · :8004/v1 · UU PDP",
  },
  {
    id: "llms",
    x: 666,
    y: 108,
    w: 228,
    h: 110,
    label: "Upstream LLM Pool",
    sublabel: "Vertex · Gemini · OpenAI",
  },
  {
    id: "supabase",
    x: 144,
    y: 334,
    w: 636,
    h: 68,
    label: "Shared Supabase Cloud",
    sublabel: "Auth · RLS · BYOK Vault · Hybrid RAG · AI Memory",
  },
];

interface EdgeMeta {
  id: string;
  from: NodeId;
  to: NodeId;
  d: string;
  duration: number;
  delay: number;
  primary?: boolean;
}

const EDGES: EdgeMeta[] = [
  {
    id: "rfp-gateway",
    from: "rfp",
    to: "gateway",
    d: "M 256 65 C 296 65, 296 126, 334 126",
    duration: 2.3,
    delay: 0,
    primary: true,
  },
  {
    id: "account-gateway",
    from: "account",
    to: "gateway",
    d: "M 256 163 L 334 163",
    duration: 2.0,
    delay: 0.4,
    primary: true,
  },
  {
    id: "deck-gateway",
    from: "deck",
    to: "gateway",
    d: "M 256 261 C 296 261, 296 200, 334 200",
    duration: 2.4,
    delay: 0.8,
    primary: true,
  },
  {
    id: "gateway-llms",
    from: "gateway",
    to: "llms",
    d: "M 586 163 L 666 163",
    duration: 1.9,
    delay: 0.2,
    primary: true,
  },
  {
    id: "gateway-supabase",
    from: "gateway",
    to: "supabase",
    d: "M 460 232 L 460 334",
    duration: 2.2,
    delay: 0.5,
    primary: true,
  },
  {
    id: "rfp-supabase",
    from: "rfp",
    to: "supabase",
    d: "M 36 65 L 18 65 L 18 368 L 144 368",
    duration: 3.4,
    delay: 0.1,
  },
  {
    id: "account-supabase",
    from: "account",
    to: "supabase",
    d: "M 36 163 L 18 163 L 18 368 L 144 368",
    duration: 3.0,
    delay: 0.6,
  },
  {
    id: "deck-supabase",
    from: "deck",
    to: "supabase",
    d: "M 36 261 L 18 261 L 18 368 L 144 368",
    duration: 2.6,
    delay: 1.1,
  },
];

const NODE_ICONS: Record<NodeId, React.ComponentType<{ className?: string }>> = {
  rfp: FileText,
  account: Target,
  deck: Presentation,
  gateway: ShieldCheck,
  llms: Cpu,
  supabase: Database,
};

export function ArchitectureFlow({ copy }: ArchitectureFlowProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<NodeId>("gateway");
  const [focusedId, setFocusedId] = useState<NodeId | null>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [18, 0, 0, -14]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.22, 0.82, 1], [0.7, 1, 1, 0.88]);

  const activeNode = copy.architecture.nodes[selectedId];
  const ActiveIcon = NODE_ICONS[selectedId];

  const isEdgeHighlighted = (edge: EdgeMeta) =>
    edge.from === selectedId || edge.to === selectedId;

  const isNodeConnected = (id: NodeId) => {
    if (id === selectedId) return true;
    return EDGES.some(
      (edge) =>
        (edge.from === selectedId && edge.to === id) ||
        (edge.to === selectedId && edge.from === id),
    );
  };

  return (
    <section
      id="architecture"
      ref={stageRef}
      className="relative overflow-x-clip border-b border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            {copy.architecture.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
            {copy.architecture.subtitle}
          </p>
          <p className="mt-2.5 inline-flex items-center gap-1.5 text-[12.5px] text-[var(--text-muted)]">
            <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>{copy.architecture.hint}</span>
          </p>
        </div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: stageY, opacity: stageOpacity }}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
        >
          {/* Interactive SVG Data-Flow Topology */}
          <div className="stage-frame overflow-hidden lg:col-span-8">
            <div className="blueprint-grid p-3 sm:p-5">
              <svg
                viewBox="0 0 920 420"
                className="block h-auto w-full"
                role="group"
                aria-label={copy.architecture.title}
              >
                <defs>
                  <linearGradient id="finako-gw-tint" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.11" />
                    <stop offset="100%" stopColor="var(--brand-emerald)" stopOpacity="0.04" />
                  </linearGradient>
                </defs>

                {/* Connection paths */}
                <g aria-hidden="true">
                  {EDGES.map((edge) => {
                    const active = isEdgeHighlighted(edge);
                    return (
                      <g key={edge.id}>
                        <path
                          d={edge.d}
                          fill="none"
                          stroke={active ? "var(--accent)" : "var(--border-strong)"}
                          strokeWidth={active ? (edge.primary ? 2.4 : 1.9) : edge.primary ? 1.5 : 1.2}
                          strokeOpacity={active ? 0.85 : 0.45}
                          strokeDasharray={edge.primary ? undefined : "4 5"}
                          strokeLinecap="round"
                          style={{ transition: "stroke 200ms ease, stroke-opacity 200ms ease, stroke-width 200ms ease" }}
                        />

                        {active && !prefersReducedMotion && (
                          <path
                            d={edge.d}
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="2.5"
                            strokeDasharray="6 14"
                            strokeLinecap="round"
                            strokeOpacity="0.9"
                          >
                            <animate
                              attributeName="stroke-dashoffset"
                              from="20"
                              to="0"
                              dur={`${Math.max(0.8, edge.duration * 0.45)}s`}
                              repeatCount="indefinite"
                            />
                          </path>
                        )}

                        {active && !prefersReducedMotion && (
                          <circle r={edge.primary ? "4" : "3"} fill="var(--accent)">
                            <animateMotion
                              dur={`${edge.duration}s`}
                              begin={`${edge.delay}s`}
                              repeatCount="indefinite"
                              path={edge.d}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}

                  {/* Subtle center vertical protocol label */}
                  <rect
                    x="412"
                    y="270"
                    width="96"
                    height="24"
                    rx="12"
                    fill="var(--bg-surface)"
                    stroke={isNodeConnected("supabase") ? "var(--accent-border)" : "var(--border-hairline)"}
                  />
                  <text
                    x="460"
                    y="286"
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    RLS · AES-256
                  </text>
                </g>

                {/* Clickable SVG Nodes */}
                {NODE_LAYOUT.map((node) => {
                  const isSelected = node.id === selectedId;
                  const isConnected = isNodeConnected(node.id);
                  const isGateway = node.id === "gateway";
                  const isFocused = focusedId === node.id;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${copy.architecture.nodes[node.id].title} — ${copy.architecture.nodes[node.id].role}`}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      onFocus={() => setFocusedId(node.id)}
                      onBlur={() => setFocusedId(null)}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isFocused && (
                        <rect
                          x={node.x - 4}
                          y={node.y - 4}
                          width={node.w + 8}
                          height={node.h + 8}
                          rx="18"
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth="2"
                        />
                      )}

                      {isGateway && (
                        <rect
                          x={node.x}
                          y={node.y}
                          width={node.w}
                          height={node.h}
                          rx="14"
                          fill="var(--bg-surface)"
                          pointerEvents="none"
                        />
                      )}

                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="14"
                        fill={isGateway ? "url(#finako-gw-tint)" : "var(--bg-surface)"}
                        stroke={
                          isSelected
                            ? "var(--accent)"
                            : isConnected
                              ? "var(--accent-border)"
                              : "var(--border-strong)"
                        }
                        strokeWidth={isSelected ? "2.2" : "1.2"}
                        style={{
                          transition: "stroke 180ms ease, stroke-width 180ms ease, opacity 180ms ease",
                        }}
                      />

                      {/* Status indicator dot */}
                      <circle
                        cx={node.x + 22}
                        cy={node.y + (node.id === "supabase" ? 26 : 26)}
                        r="4.5"
                        fill={
                          isSelected
                            ? "var(--accent)"
                            : isConnected
                              ? "var(--brand-emerald)"
                              : "var(--border-strong)"
                        }
                      />

                      {/* Node text */}
                      {node.id === "supabase" ? (
                        <>
                          <text
                            x={node.x + 36}
                            y={node.y + 31}
                            fill="var(--text-primary)"
                            fontSize="15"
                            fontWeight="700"
                            letterSpacing="-0.02em"
                          >
                            {node.label}
                          </text>
                          <text
                            x={node.x + 36}
                            y={node.y + 52}
                            fill="var(--text-secondary)"
                            fontSize="11.5"
                            fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                          >
                            {node.sublabel}
                          </text>
                          <text
                            x={node.x + node.w - 20}
                            y={node.y + 31}
                            textAnchor="end"
                            fill="var(--status-ok)"
                            fontSize="11"
                            fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                            fontWeight="600"
                          >
                            PostgreSQL · pgvector
                          </text>
                        </>
                      ) : isGateway ? (
                        <>
                          <text
                            x={node.x + 36}
                            y={node.y + 31}
                            fill="var(--status-ok)"
                            fontSize="11"
                            fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                            fontWeight="600"
                          >
                            CONTROL PLANE
                          </text>
                          <text
                            x={node.x + 22}
                            y={node.y + 62}
                            fill="var(--text-primary)"
                            fontSize="17"
                            fontWeight="700"
                            letterSpacing="-0.025em"
                          >
                            Enterprise AI
                          </text>
                          <text
                            x={node.x + 22}
                            y={node.y + 84}
                            fill="var(--text-primary)"
                            fontSize="17"
                            fontWeight="700"
                            letterSpacing="-0.025em"
                          >
                            Gateway v1.0
                          </text>
                          <text
                            x={node.x + 22}
                            y={node.y + 114}
                            fill="var(--text-secondary)"
                            fontSize="11.5"
                            fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                          >
                            :8004/v1 · UU PDP · Cache
                          </text>
                        </>
                      ) : (
                        <>
                          <text
                            x={node.x + 36}
                            y={node.y + 31}
                            fill="var(--text-primary)"
                            fontSize={node.id === "llms" ? "15.5" : "15"}
                            fontWeight="700"
                            letterSpacing="-0.02em"
                          >
                            {node.label}
                          </text>
                          <text
                            x={node.x + 22}
                            y={node.y + (node.id === "llms" ? 58 : 55)}
                            fill="var(--text-secondary)"
                            fontSize="11.5"
                            fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                          >
                            {node.sublabel}
                          </text>
                          {node.id === "llms" && (
                            <text
                              x={node.x + 22}
                              y={node.y + 84}
                              fill="var(--status-ok)"
                              fontSize="10.5"
                              fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
                              fontWeight="600"
                            >
                              auto · fast · deep · cost
                            </text>
                          )}
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Sleek Node Technical Inspector */}
          <aside
            aria-live="polite"
            className="surface-card p-5 sm:p-6 lg:col-span-4 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                <Layers className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {copy.architecture.inspectorTitle}
              </span>
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="pt-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[17px] font-bold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
                      {activeNode.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
                      {activeNode.role}
                    </p>
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto rounded-[9px] border border-[var(--border-hairline)] bg-[var(--bg-recessed)] px-3 py-2 font-mono text-[11.5px] text-[var(--status-ok)]">
                  {activeNode.endpoint}
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {activeNode.detail}
                </p>

                <ul className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  {activeNode.guards.map((guard) => (
                    <li
                      key={guard}
                      className="flex items-center gap-2.5 py-2.5 text-[12.5px] font-medium text-[var(--text-primary)]"
                    >
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{guard}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Quick node switcher row for touch/keyboard convenience */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
              {NODE_LAYOUT.map((node) => {
                const active = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-[8px] border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--status-ok)]"
                        : "border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {node.id === "supabase" ? (
                      <span className="inline-flex items-center gap-1">
                        <Cloud className="h-3 w-3" aria-hidden="true" />
                        supabase
                      </span>
                    ) : (
                      node.id
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
