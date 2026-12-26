"use client";

import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { COPY, type Lang } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { HeroStage } from "@/components/HeroStage";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { InteractivePlayground } from "@/components/InteractivePlayground";
import { SuiteShowcase } from "@/components/SuiteShowcase";
import { PosSpotlight } from "@/components/PosSpotlight";
import { FounderFooter } from "@/components/FounderFooter";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("id");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("finako-theme");
      const darkActive =
        savedTheme === "dark" ||
        (savedTheme !== "light" && document.documentElement.classList.contains("dark"));
      setIsDark(darkActive);
      document.documentElement.classList.toggle("dark", darkActive);

      const savedLang = localStorage.getItem("finako-lang");
      if (savedLang === "en" || savedLang === "id") {
        setLang(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  const handleLangChange = useCallback((next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("finako-lang", next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("finako-theme", next ? "dark" : "light");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const copy = COPY[lang];

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen w-full bg-[var(--bg-app)] text-[var(--text-primary)]">
        <Navbar
          copy={copy}
          lang={lang}
          onLangChange={handleLangChange}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />
        <main>
          <HeroStage copy={copy} lang={lang} />
          <ArchitectureFlow copy={copy} />
          <InteractivePlayground copy={copy} lang={lang} />
          <SuiteShowcase copy={copy} />
          <PosSpotlight copy={copy} lang={lang} />
          <FounderFooter copy={copy} />
        </main>
      </div>
    </MotionConfig>
  );
}
