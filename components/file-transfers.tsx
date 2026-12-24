"use client";

import { useState, type ReactNode } from "react";
import type { Copy } from "@/lib/i18n";
import { Enlarge } from "./image-viewer";

export function FileTransfers({ t, more, enlarge, screens }: {
  t: Copy["transfers"];
  more: string;
  enlarge: string;
  screens: { src: string | null; image: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  const [, title, caption] = t.items[active];
  const { src, image } = screens[active];
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
      <div>
        <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-5xl">{t.title}</h2>
        <p className="mt-5 text-lg leading-8 text-ink/75">{t.body}</p>
        <div className="mt-5 grid grid-cols-2 gap-x-3" role="group" aria-label={t.title}>
          {t.items.map(([id, name], i) => (
            <button type="button" key={id} onClick={() => setActive(i)} aria-pressed={i === active}
              className="border-b border-line py-3 text-left text-sm text-muted hover:text-ink aria-pressed:border-phosphor aria-pressed:text-ink sm:text-base">
              {name}
            </button>
          ))}
        </div>
        <p className="mt-5 min-h-[4.5rem] text-pretty leading-6 text-ink/85" aria-live="polite">{caption}</p>
        <a className="mt-3 inline-block text-sm text-muted underline underline-offset-4 hover:text-phosphor" href={more}>{t.more}</a>
      </div>
      <div className="min-w-0">
        {src ? (
          <Enlarge src={src} title={title} className="group block w-full cursor-zoom-in text-left">
            {image}
            <span className="mt-2 block text-sm text-muted underline underline-offset-4 group-hover:text-phosphor">{enlarge}</span>
          </Enlarge>
        ) : image}
      </div>
    </div>
  );
}
