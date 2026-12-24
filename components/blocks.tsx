import { Enlarge } from "./image-viewer";
import type { ReactNode } from "react";
import type { Extra, Lang, Scene } from "@/lib/i18n";
import { shotSize } from "@/lib/shot-sizes";
import { COLS, guiShot, tuiShot } from "@/lib/shots";
import { TerminalShot } from "./terminal-screen";

/** The building blocks the home page, the features page and the comparison share. */

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-phosphor">{children}</p>;
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="max-w-5xl text-balance text-3xl font-medium leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl">
      {children}
    </h2>
  );
}

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative scroll-mt-20 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

/** A compact section opening: one reading column keeps the explanation attached
 * to its title instead of floating on the far side of a wide screen. */
export function Heading({ eyebrow, title, body }: { eyebrow?: ReactNode; title: ReactNode; body?: ReactNode }) {
  return (
    <div className="max-w-5xl">
      {eyebrow && <div className="mb-4"><Eyebrow>{eyebrow}</Eyebrow></div>}
      <H2>{title}</H2>
      {body && <div className="mt-5 max-w-3xl text-lg leading-8 text-ink/65">{body}</div>}
    </div>
  );
}

export function Points({ items }: { items: [string, string][] }) {
  return (
    <div className="space-y-6">
      {items.map(([title, body]) => (
        <div key={title} className="border-t border-line pt-6">
          <h3 className="text-lg font-medium tracking-[-0.025em] text-ink">{title}</h3>
          <p className="mt-2 max-w-xl text-[15px] leading-6 text-muted">{body}</p>
        </div>
      ))}
    </div>
  );
}

/** A link out of a section, to the page that says more. */
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 text-lg font-medium text-ink underline decoration-white/30 underline-offset-4 hover:decoration-phosphor"
    >
      {children}
      <span className="text-phosphor transition-transform group-hover:translate-x-0.5">→</span>
    </a>
  );
}

/**
 * The captures in one language: `screen` for a terminal scene, `shot` for a
 * "tui:<scene>" or "gui:<name>" reference as the copy carries them.
 */
export function capturesFor(lang: Lang) {
  const screen = (scene: Scene | Extra, label: string) => {
    const s = tuiShot(lang, scene);
    return s ? (
      <Enlarge src={s.src} title={label}>
        <TerminalShot shot={s} cols={COLS} label={label} />
      </Enlarge>
    ) : null;
  };
  const shot = (ref: string, label: string) => {
    const [kind, name] = ref.split(":");
    if (kind === "tui") return screen(name as Scene | Extra, label);
    const src = guiShot(lang, name);
    return src ? (
      <Enlarge src={src} title={label}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a capture, served as-is */}
        <img src={src} alt={label} {...shotSize(src)} loading="lazy" className="block w-full" />
      </Enlarge>
    ) : null;
  };
  return { screen, shot };
}
