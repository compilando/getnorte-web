"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import type { Copy } from "@/lib/i18n";
import type { Shot, ThemeView } from "@/lib/shots";
import { Enlarge } from "./image-viewer";
import { TerminalShot } from "./terminal-screen";
import { ThemeSettings, type ThemeSettingsLabels } from "./theme-picker";

export const DEMO_EVENT = "norte:demo";

type Film = { webm: string; mp4: string; poster: string };
type Mode = "window" | "terminal" | "film";

// The product screenshots keep their original colours. These lighter accents
// keep the page readable on black, including for the three light presets.
const accents: Record<string, [string, number]> = {
  "catppuccin-mocha": ["#b7ff52", 0],
  default: ["#70d6ff", 126],
  nord: ["#a6d9e7", 110],
  "gruvbox-dark": ["#fabd2f", -35],
  "vscode-dark": ["#56baff", 143],
  "retro-crt": ["#2ee65c", 53],
  "retro-crt-amber": ["#ffb000", -41],
  "catppuccin-latte": ["#c9adff", 199],
  "gruvbox-light": ["#ffe197", -23],
  "vscode-light": ["#a7c7ff", 155],
};

export function HeroStage({
  children, themes, fallback, cols, film, labels, filmNote, settings, enlarge,
}: {
  children: ReactNode;
  themes: ThemeView[];
  fallback: Shot | null;
  cols: number;
  film: Film | null;
  labels: Copy["hero"]["views"];
  filmNote: string;
  enlarge: string;
  settings: ThemeSettingsLabels;
}) {
  const [selected, setSelected] = useState(themes[0]);
  const [preview, setPreview] = useState<ThemeView | null>(null);
  const [mode, setMode] = useState<Mode>(selected?.window ? "window" : selected || fallback ? "terminal" : "film");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const figureRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!film) return;
    const onDemo = () => {
      setMode("film");
      setPreview(null);
      window.requestAnimationFrame(() => {
        const video = videoRef.current;
        if (!video) return;
        video.focus({ preventScroll: true });
        figureRef.current?.scrollIntoView({ block: "nearest" });
        video.currentTime = 0;
        void video.play().catch(() => {});
      });
    };
    window.addEventListener(DEMO_EVENT, onDemo);
    return () => window.removeEventListener(DEMO_EVENT, onDemo);
  }, [film]);

  const theme = preview ?? selected;
  const [accent, hue] = accents[theme?.id] ?? accents["catppuccin-mocha"];
  const views = {
    window: theme?.window ? { src: theme.window } : null,
    terminal: theme?.terminal ? { src: theme.terminal } : fallback,
  };
  const shot = mode === "film" ? null : views[mode];
  const caption = [mode === "film" ? labels.film : labels[mode], theme?.name].filter(Boolean).join(" · ");
  const image = shot && (
    <TerminalShot shot={shot} cols={cols} label={[labels.panes, theme?.name].filter(Boolean).join(" · ")} lazy={false} />
  );

  return (
    <section id="top" className="relative pt-[68px]" style={{ "--hero-accent": accent } as CSSProperties}>
      <div
        className="aurora-bg pointer-events-none absolute inset-0 opacity-25 transition-[filter] duration-300 lg:opacity-50"
        style={{ filter: `hue-rotate(${hue}deg)` }}
      />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-6 px-4 py-7 sm:px-8 sm:py-12 lg:grid-cols-[.77fr_1.23fr] lg:gap-10 lg:px-12 xl:gap-16">
        {children}
        <div id="stage" className="min-w-0 scroll-mt-24">
          <figure id="themes" ref={figureRef} className="flex scroll-mt-20 scroll-mb-5 flex-col gap-2">
            <div className="flex items-center gap-3 text-xs min-[370px]:text-sm sm:gap-6" role="group" aria-label={labels.label}>
              {(["window", "terminal"] as const).map((item) => views[item] && (
                <button
                  key={item}
                  type="button"
                  aria-pressed={mode === item}
                  onClick={() => setMode(item)}
                  className="flex items-center gap-2 border-b-2 border-transparent py-2 text-muted hover:text-ink aria-pressed:border-[var(--hero-accent)] aria-pressed:text-ink"
                >
                  <svg aria-hidden className="hidden size-4 sm:block" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1.5" y="2.5" width="17" height={item === "window" ? 12 : 15} rx="2" />
                    <path d={item === "window" ? "M10 15v3m-4 0h8M2 6h16" : "m5 7 3 3-3 3m5 0h4"} />
                  </svg>
                  {labels[item]}
                </button>
              ))}
              {mode === "film" ? (
                <a className="ml-auto underline underline-offset-4" href="#agents">{labels.steps}</a>
              ) : shot?.src && (
                <Enlarge className="ml-auto py-2 text-muted underline underline-offset-4 hover:text-ink" src={shot.src} title={caption}>
                  {enlarge}
                </Enlarge>
              )}
            </div>

            <div className="order-2 grid aspect-[3/2] items-center overflow-hidden rounded-md border border-white/15 bg-night sm:order-none">
              {mode === "film" && film ? (
                <video
                  ref={videoRef}
                  poster={film.poster}
                  aria-label={labels.film}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="block aspect-video w-full focus-visible:outline-offset-[-2px]"
                >
                  <source src={film.webm} type="video/webm" />
                  <source src={film.mp4} type="video/mp4" />
                </video>
              ) : shot?.src ? (
                <Enlarge src={shot.src} title={caption} label={`${enlarge} · ${caption}`} className="block w-full cursor-zoom-in">{image}</Enlarge>
              ) : image}
            </div>

            {mode === "film" ? (
              <figcaption className="order-last mt-1 text-sm text-muted">{filmNote}</figcaption>
            ) : themes.length > 1 && (
              <figcaption className="grid items-center gap-x-3 text-[13px] sm:mt-1 xl:grid-cols-[auto_1fr_auto]">
                <div className="col-start-1 row-start-1 flex items-baseline gap-2 xl:min-w-[166px]">
                  <span className="text-muted">{labels.theme}</span>
                  <span className="font-medium">{theme.name}</span>
                </div>
                <div
                  role="radiogroup"
                  aria-label={labels.theme}
                  className="col-span-2 grid h-11 grid-cols-10 items-center xl:col-span-1 xl:col-start-2 xl:row-start-1"
                  onPointerLeave={() => setPreview(null)}
                  onKeyDown={() => setPreview(null)}
                >
                  {themes.map((item) => (
                    <label
                      key={item.id}
                      title={item.name}
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse" && item[mode]) setPreview(item);
                      }}
                      className="relative grid h-full cursor-pointer place-items-center"
                    >
                      <input
                        className="peer sr-only"
                        type="radio"
                        name="hero-theme"
                        aria-label={item.name}
                        checked={item.id === selected.id}
                        disabled={!item[mode]}
                        onClick={() => {
                          if (window.matchMedia("(max-width: 639px)").matches) {
                            figureRef.current?.scrollIntoView({ block: "nearest" });
                          }
                        }}
                        onChange={() => {
                          setSelected(item);
                          setPreview(null);
                        }}
                      />
                      <span
                        aria-hidden
                        className="h-5 w-5 min-[360px]:h-6 min-[360px]:w-6 rounded-full border border-white/25 transition-transform peer-checked:ring-2 peer-checked:ring-[var(--hero-accent)] peer-checked:ring-offset-2 peer-checked:ring-offset-night peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[5px] peer-disabled:opacity-30 sm:h-7 sm:w-7"
                        style={{
                          background: `linear-gradient(135deg, ${item.bg} 50%, ${item.accent} 50%)`,
                          transform: preview === item ? "translateY(-3px)" : undefined,
                        }}
                      />
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  className="col-start-2 row-start-1 justify-self-end py-2 text-muted hover:text-ink xl:col-start-3"
                  aria-controls="hero-theme-settings"
                  aria-haspopup="dialog"
                  onClick={() => dialogRef.current?.showModal()}
                >
                  {labels.use} <span aria-hidden>↗</span>
                </button>
              </figcaption>
            )}
          </figure>
          {selected && (
            <dialog
              ref={dialogRef}
              id="hero-theme-settings"
              aria-labelledby="theme-name"
              className="m-auto w-[min(92vw,480px)] rounded-xl border border-line bg-surface p-0 text-ink shadow-terminal backdrop:bg-black/75"
              onClick={(event) => {
                if (event.target === event.currentTarget) dialogRef.current?.close();
              }}
            >
              <div className="space-y-5 p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <h2 id="theme-name" className="text-xl font-medium">{selected.name}</h2>
                  <button
                    type="button"
                    className="size-10 text-2xl text-muted hover:text-ink"
                    aria-label={labels.close}
                    onClick={() => dialogRef.current?.close()}
                  >
                    ×
                  </button>
                </div>
                <ThemeSettings id={selected.id} labels={settings} />
              </div>
            </dialog>
          )}
        </div>
      </div>
    </section>
  );
}
