"use client";

import { useState } from "react";
import { Camera, Mic } from "lucide-react";
import { Clip } from "./clip";
import { aiForms, type AiForm } from "@/lib/ai-features";
import { cn } from "@/lib/utils";

/**
 * The AI forms, one clip at a time. It moves to the next clip by itself until
 * the visitor picks one; the picked clip then repeats.
 */
export function AiForms({ only, start = 0 }: { only?: AiForm["id"][]; start?: number }) {
  const forms = only ? aiForms.filter((f) => only.includes(f.id)) : aiForms;
  const steps = forms.flatMap((f) => f.clips.map((c) => ({ form: f, clip: c })));
  const [at, setAt] = useState(start);
  const [picked, setPicked] = useState(false);
  const now = steps[at];
  const pick = (i: number) => {
    setAt(i);
    setPicked(true);
  };

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div className="order-2 lg:order-1">
        <p className="ozzo-display hidden min-h-[2.1em] text-4xl text-white lg:block xl:text-5xl" aria-live="off">
          {now.clip.line}
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:mt-8 lg:grid-cols-2">
          {steps.map((s, i) => {
            const on = i === at;
            const Mode = s.clip.mode === "voice" ? Mic : Camera;
            return (
              <button
                key={s.clip.id}
                type="button"
                aria-pressed={on}
                onClick={() => pick(i)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors sm:p-4",
                  on
                    ? "border-white/60 bg-white text-ink"
                    : "border-white/15 bg-white/[0.05] text-white hover:border-white/40",
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                    on ? "bg-primary text-white" : "bg-white/10",
                  )}
                >
                  <Mode className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-bold leading-tight">{s.form.name}</span>
                  <span className={cn("block text-xs", on ? "text-ink/70" : "text-white/60")}>
                    {s.clip.mode === "voice" ? "by voice" : "by photo"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <p className="ozzo-display mb-5 text-3xl text-white lg:hidden">{now.clip.line}</p>
        <Clip
          id={now.clip.id}
          onDone={picked ? undefined : () => setAt((i) => (i + 1) % steps.length)}
          className="mx-auto max-w-[40rem]"
        />
      </div>
    </div>
  );
}
