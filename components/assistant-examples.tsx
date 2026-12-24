"use client";

import { useState } from "react";
import type { Copy } from "@/lib/i18n";
import { Enlarge } from "./image-viewer";

type Case = keyof Copy["assistant"]["cases"];

// File names and sizes come from the capture fixture. The sample invoice
// values illustrate the output format. No model is called by this page.
const files = [
  ["debian-13.1.0-amd64-netinst.iso", 64],
  ["Northern lights, a timelapse.mp4", 40],
  ["norte-0.3.0-alpha.4.AppImage", 24],
] as const;

export function AssistantExamples({ t, captures, features }: {
  t: Copy["assistant"];
  captures: Record<Case, string | null>;
  features: string;
}) {
  const [active, setActive] = useState<Case>("invoices");
  const example = t.cases[active];
  const src = captures[active];

  return (
    <div className="mt-7">
      <div role="group" aria-label={t.title} className="flex flex-wrap gap-x-3 border-b border-line sm:gap-x-8">
        {(["invoices", "space", "zip"] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-pressed={id === active}
            className="border-b-2 border-transparent py-3 text-xs min-[360px]:text-[13px] text-muted hover:text-ink aria-pressed:border-phosphor aria-pressed:text-ink sm:text-base"
          >
            {t.cases[id].label}
          </button>
        ))}
      </div>
      <div className="mt-7 grid gap-6 lg:grid-cols-[.9fr_1.1fr] lg:gap-14" aria-live="polite">
        <div>
          <h3 className="text-pretty text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{example.prompt}</h3>
          <p className="mt-3 text-base leading-7 text-ink/75">{example.detail}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted underline-offset-4">
            {src && (
              <Enlarge src={src} title={`${t.title} · ${example.label}`} className="underline hover:text-phosphor">
                {t.show}
              </Enlarge>
            )}
            {active === "invoices" && <a className="underline hover:text-phosphor" href={`${features}#invoices`}>{t.more}</a>}
          </div>
        </div>

        <div className="min-w-0 rounded-lg border border-line bg-surface p-4 sm:px-7 sm:py-6">
          <p className="mb-4 text-sm text-muted">{t.result}</p>
          {active === "invoices" && (
            <table className="w-full text-left text-xs tabular-nums sm:text-base">
              <thead>
                <tr>{t.cases.invoices.columns.map((name) => (
                  <th scope="col" key={name} className="pb-2 font-medium text-muted last:text-right">{name}</th>
                ))}</tr>
              </thead>
              <tbody>
                {["08", "09"].map((month, i) => (
                  <tr className="border-t border-line" key={month}>
                    <td className="py-3 pr-1 font-mono text-[11px] sm:text-sm">invoice-2026-{month}.pdf</td>
                    <td>2026-{month}-{10 + i}</td>
                    <td className="text-right text-phosphor">{t.cases.invoices.amounts[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {active === "space" && (
            <ol className="space-y-3 text-xs sm:text-sm">
              {files.map(([name, size]) => (
                <li key={name}>
                  <div className="flex justify-between gap-2">
                    <span className="truncate">{name}</span>
                    <span className="shrink-0 font-mono">{size} MiB</span>
                  </div>
                  <div className="mt-2 h-1 bg-line"><div className="h-full bg-phosphor" style={{ width: `${100 * size / files[0][1]}%` }} /></div>
                </li>
              ))}
            </ol>
          )}
          {active === "zip" && (
            <div className="grid gap-3 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-6">
              <div>
                <p className="text-muted">{t.cases.zip.from}</p>
                <code className="mt-2 block">Downloads/viaje.zip</code>
              </div>
              <span className="text-xl text-phosphor" aria-hidden><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>
              <div>
                <p className="text-muted">{t.cases.zip.to} · @2</p>
                <code className="mt-2 block">Photos/</code>
                <code className="block text-phosphor">└ 2026-01 Tromsø/</code>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-muted">{t.setup}</p>
    </div>
  );
}
