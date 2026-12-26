"use client";

import React from "react";
import { ArrowUpRight, Code2 } from "lucide-react";
import type { CopyBundle } from "@/lib/i18n";
import { FinakoLogo, SpeedLineAccent } from "@/components/FinakoLogo";

interface FounderFooterProps {
  copy: CopyBundle;
}

export function FounderFooter({ copy }: FounderFooterProps) {
  return (
    <>
      {/* Engineering Principles & Production Stack */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {copy.principles.title}
            </h2>
          </div>

          {/* 2x2 hairline-ruled architectural typography grid */}
          <div className="mt-10 grid grid-cols-1 border-y border-[var(--border-hairline)] md:grid-cols-2">
            {copy.principles.items.map((item, idx) => {
              const borderClasses = [
                "border-b border-[var(--border-hairline)] md:border-r md:pr-10",
                "border-b border-[var(--border-hairline)] md:pl-10",
                "border-b border-[var(--border-hairline)] md:border-b-0 md:border-r md:pr-10",
                "md:pl-10",
              ][idx];

              return (
                <div key={item.title} className={`py-8 ${borderClasses ?? ""}`}>
                  <h3 className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Production Stack — crisp 4-row table */}
          <div className="mt-16 lg:mt-20">
            <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              {copy.principles.stackTitle}
            </h3>

            <div className="mt-5 overflow-x-auto border-t border-[var(--border-hairline)]">
              <table className="w-full min-w-[520px] text-left">
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {copy.principles.stackRows.map((row) => (
                    <tr key={row.layer}>
                      <th
                        scope="row"
                        className="w-44 py-4 pr-6 align-top font-mono text-[12px] font-medium text-[var(--text-muted)] whitespace-nowrap"
                      >
                        {row.layer}
                      </th>
                      <td className="py-4 text-[14px] leading-relaxed text-[var(--text-primary)]">
                        {row.tech}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Contact */}
      <section
        id="contact"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)]/65 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <SpeedLineAccent className="mb-5 h-2.5 w-11" />
              <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {copy.founder.title}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {copy.founder.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={copy.founder.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>{copy.founder.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </a>
                <a
                  href={copy.founder.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Code2 className="h-4 w-4" strokeWidth={1.9} />
                  <span>{copy.founder.secondaryCta}</span>
                </a>
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <div className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {copy.founder.name}
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {copy.founder.role}
              </p>

              <dl className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {copy.founder.credentials.map((cred) => (
                  <div
                    key={cred.value}
                    className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 font-mono text-[11.5px] font-medium text-[var(--text-primary)] tabular-nums">
                      {cred.value}
                    </dt>
                    <dd className="text-[12.5px] text-[var(--text-secondary)] sm:text-right">
                      {cred.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] text-[var(--text-muted)]">
                <span>finako.me</span>
                <span aria-hidden="true">·</span>
                <a
                  href={copy.founder.companyLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {copy.founder.companyLinkedinLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-app)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="space-y-2">
            <FinakoLogo height={22} />
            <p className="text-[12.5px] text-[var(--text-muted)]">
              {copy.founder.footerNote}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <div className="flex flex-wrap items-center gap-5 text-[13px] text-[var(--text-secondary)]">
              <a
                href="https://finako.me"
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                finako.me
              </a>
              <a
                href={copy.founder.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
              <a
                href={copy.founder.companyLinkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {copy.founder.companyLinkedinLabel}
              </a>
              <a
                href={copy.founder.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                GitHub
              </a>
            </div>
            <p className="text-[12px] text-[var(--text-muted)]">
              {copy.founder.rights}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
