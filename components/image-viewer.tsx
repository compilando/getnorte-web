"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Copy } from "@/lib/i18n";
import { shotSize } from "@/lib/shot-sizes";

type Picture = { src: string; title: string };
const Preview = createContext<{ open: (picture: Picture) => void; enlarge: string } | null>(null);

export function Enlarge({
  src, title, children, className, label,
}: { src?: string | null; title: string; children: ReactNode; className?: string; label?: string }) {
  const viewer = useContext(Preview);
  if (!src || !viewer) return children;
  return (
    <button
      type="button"
      className={className ?? "block w-full cursor-zoom-in"}
      aria-haspopup="dialog"
      aria-label={label ?? `${viewer.enlarge} · ${title}`}
      onClick={() => viewer.open({ src, title })}
    >
      {children}
    </button>
  );
}

/** One viewer for the whole page. Back dismisses it without navigating to an image URL. */
export function ImageViewer({ labels, children }: { labels: Copy["viewer"]; children: ReactNode }) {
  const [picture, setPicture] = useState<Picture | null>(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const restore = () => {
      const item = history.state?.norteShot;
      setZoom(false);
      setPicture(item?.src?.startsWith("/shots/") ? item : null);
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useEffect(() => {
    if (picture) dialog.current?.showModal();
    else dialog.current?.close();
  }, [picture]);

  function open(item: Picture) {
    history.pushState({ norteShot: item }, "", location.href);
    setPicture(item);
  }

  function close() {
    if (history.state?.norteShot) history.back();
    else setPicture(null);
  }

  function toggle(x = 0.5, y = 0.5) {
    setZoom(!zoom);
    requestAnimationFrame(() => {
      const node = pane.current;
      if (!node) return;
      node.scrollTo(zoom ? 0 : x * node.scrollWidth - node.clientWidth / 2, zoom ? 0 : y * node.scrollHeight - node.clientHeight / 2);
    });
  }

  return (
    <Preview.Provider value={{ open, enlarge: labels.enlarge }}>
      {children}
      <dialog
        ref={dialog}
        id="image-viewer"
        className="m-auto h-[94dvh] w-[96vw] max-w-none overflow-hidden rounded-lg border border-line bg-night p-0 text-ink backdrop:bg-black/90"
        aria-labelledby="picture-title"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget || event.target === pane.current) close();
        }}
      >
        {picture && (
          <div className="flex h-full flex-col">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2 sm:gap-6 sm:px-5">
              <h2 id="picture-title" className="mr-auto w-full text-sm font-medium sm:w-auto sm:max-w-[60%]">{picture.title}</h2>
              <button type="button" className="h-10 shrink-0 px-2 text-sm text-muted hover:text-ink" onClick={() => toggle()}>
                {zoom ? labels.fit : labels.zoom}
              </button>
              <button type="button" className="h-10 shrink-0 rounded-md bg-ink px-3 text-sm font-medium text-night" onClick={close}>
                {labels.close} <span aria-hidden>×</span>
              </button>
            </div>
            <div ref={pane} tabIndex={0} className="flex min-h-0 flex-1 overflow-auto overscroll-contain focus-visible:outline-offset-[-3px]">
              {/* eslint-disable-next-line @next/next/no-img-element -- zoom needs the original capture */}
              <img
                {...shotSize(picture.src)}
                src={picture.src}
                alt={picture.title}
                className={zoom ? "m-auto h-auto max-w-none shrink-0 cursor-zoom-out" : "m-auto h-auto max-h-full w-auto max-w-full cursor-zoom-in"}
                onClick={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  toggle((event.clientX - rect.x) / rect.width, (event.clientY - rect.y) / rect.height);
                }}
              />
            </div>
          </div>
        )}
      </dialog>
    </Preview.Provider>
  );
}
