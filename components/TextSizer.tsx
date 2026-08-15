"use client";

import { useState, type ReactNode } from "react";

const STEPS = [0.85, 1, 1.18, 1.4];

// Textstorleksväxlare — stora bokstäver behövs när lyktorna är tända
// och nubbarna är räknade.
export default function TextSizer({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(1);

  return (
    <div>
      <div className="flex justify-end gap-2 mb-3">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          aria-label="Mindre text"
          className="h-10 w-10 rounded-full border border-border bg-surface text-sm font-semibold text-muted active:bg-surface-2 disabled:opacity-40"
        >
          A−
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          disabled={step === STEPS.length - 1}
          aria-label="Större text"
          className="h-10 w-10 rounded-full border border-border bg-surface text-base font-semibold text-ink active:bg-surface-2 disabled:opacity-40"
        >
          A+
        </button>
      </div>
      <div style={{ fontSize: `${STEPS[step]}em` }}>{children}</div>
    </div>
  );
}
