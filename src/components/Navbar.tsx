"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import type { CopyBundle, Lang } from "@/lib/i18n";
import { FinakoLogo } from "@/components/FinakoLogo";

interface NavbarProps {
  copy: CopyBundle;
  lang: Lang;
  onLangChange: (l: Lang) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  copy,
  lang,
  onLangChange,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#systems", label: copy.nav.systems },
    { href: "#architecture", label: copy.nav.architecture },
    { href: "#simulator", label: copy.nav.simulator },
    { href: "#contact", label: copy.nav.contact },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-hairline)] bg-[var(--glass-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center rounded-lg py-1 transition-opacity hover:opacity-85"
          aria-label="Finako Home"
        >
          <FinakoLogo height={24} />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-recessed)] hover:text-[var(--text-primary)] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="relative inline-flex shrink-0 items-center rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-0.5"
          >
            {(["id", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  aria-pressed={active}
                  className={`relative z-10 h-8 cursor-pointer rounded-[8px] px-2.5 font-mono text-[11.5px] font-semibold uppercase tracking-wide transition-colors ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 36 }}
                      className="absolute inset-0 -z-10 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                    />
                  )}
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={copy.nav.toggleTheme}
            title={copy.nav.toggleTheme}
            className="btn-secondary h-9 w-9 p-0 shrink-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? "moon" : "sun"}
                initial={{ opacity: 0, rotate: -20, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 20, scale: 0.85 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="inline-flex items-center justify-center"
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <a
            href="#systems"
            className="btn-primary hidden h-9 px-3.5 text-[13px] sm:inline-flex"
          >
            <span>{copy.nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            className="btn-secondary h-9 w-9 p-0 shrink-0 md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[var(--border-hairline)] px-1 text-[14.5px] font-medium text-[var(--text-primary)] last:border-b-0"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>
              ))}
              <a
                href="#systems"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-3 w-full justify-center py-2.5 sm:hidden"
              >
                <span>{copy.nav.cta}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
