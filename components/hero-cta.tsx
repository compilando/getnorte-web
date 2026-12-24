"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";
import type { Copy } from "@/lib/i18n";
import { LINKS } from "@/lib/product";
import { DEMO_EVENT } from "./hero-stage";
import { HeroInstall } from "./hero-install";

export function HeroCta({ t, hasDemo }: { t: Copy["hero"]; hasDemo: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="hero-install"
          onClick={() => {
            setOpen((o) => !o);
            if (!open) track("install_open", { from: "hero" });
          }}
          className="inline-flex h-11 items-center gap-2 rounded-md bg-[var(--hero-accent)] px-4 text-sm font-semibold text-night transition hover:brightness-110 sm:px-5 sm:text-base"
        >
          {t.cta.install}
          <span className={open ? "rotate-180" : ""} aria-hidden>↓</span>
        </button>
        {hasDemo && (
          <button
            type="button"
            aria-controls="stage"
            onClick={() => {
              window.dispatchEvent(new CustomEvent(DEMO_EVENT));
              track("demo_play", { from: "hero" });
            }}
            className="inline-flex h-11 items-center gap-2 text-sm font-medium hover:text-[color:var(--hero-accent)] sm:text-base"
          >
            <span className="text-[11px] text-[color:var(--hero-accent)]" aria-hidden>▶</span>
            {t.cta.demo}
          </button>
        )}
      </div>
      <p className="mt-4 text-pretty text-[13px] leading-5 text-muted">{t.cta.available}</p>
      <div id="hero-install" hidden={!open} className="mt-5 border-t border-line pt-5">
        <HeroInstall t={t.install} docs={LINKS.readme} docsLabel={t.secondary} />
      </div>
    </div>
  );
}
