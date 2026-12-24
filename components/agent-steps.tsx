"use client";

import { type ReactNode, useState } from "react";
import { AppFrame } from "./app-frame";

type Step = { title: string; body: string; frame: string };

/** Let readers inspect each request and its result at their own pace. */
export function AgentSteps({ steps, screens, caption }: { steps: Step[]; screens: ReactNode[]; caption: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-10">
      <ol className="grid grid-cols-2 gap-x-3 lg:block">
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
              className="group flex h-full w-full items-baseline gap-2 border-t border-line py-3 text-left text-muted transition-colors hover:text-ink aria-pressed:border-phosphor aria-pressed:text-ink lg:gap-4 lg:py-4"
            >
              <span className="font-mono text-xs group-aria-pressed:text-phosphor" aria-hidden>0{index + 1}</span>
              <span>
                <span className="block text-sm font-medium sm:text-base">{step.title}</span>
                <span className="mt-1 hidden text-sm leading-6 lg:block">{step.body}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="min-w-0">
        <div className="mb-4 grid text-sm leading-6 text-ink/80 lg:hidden" aria-live="polite">
          {steps.map((step, index) => (
            <p key={step.title} className={`[grid-area:1/1] ${index === active ? "" : "invisible"}`}>
              {step.body}
            </p>
          ))}
        </div>
        <AppFrame title={steps[active].frame}>{screens[active]}</AppFrame>
        <p className="mt-3 text-sm text-muted">{caption}</p>
      </div>
    </div>
  );
}
