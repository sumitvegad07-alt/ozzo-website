"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Mic, Pause, Play, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The voice-to-order recording, with the salesman's words beside it.
 *
 * The screens are the real phone app and the answer is a real AI answer to a
 * real (computer-spoken) Hindi recording. The shop and prices are invented.
 * Only the speaking and waiting parts are sped up, and the note under the
 * phone says so. Re-record the clip before changing a word below: the words
 * are what the app shows under "OZZO heard".
 *
 * Times are seconds in voice-to-order.mp4.
 */
const SPEAK_FROM = 2.2;
const SPEAK_TO = 7.6;
const STEPS = [
  { from: 0, icon: Mic, label: "Rep speaks" },
  { from: 9.3, icon: Sparkles, label: "OZZO writes it" },
  { from: 11.5, icon: Check, label: "Rep checks" },
] as const;

/** `cut` words are taken back by the salesman, `fix` words replace them. */
const WORDS: { t: string; kind?: "cut" | "fix" }[] = [
  ..."श्री गणेश Traders का order लिखो। Parle-G 70 ग्राम 12 box, Lux साबुन 150 ग्राम"
    .split(" ")
    .map((t) => ({ t })),
  { t: "5 पेटी,", kind: "cut" },
  ..."नहीं नहीं, 5 नहीं".split(" ").map((t) => ({ t })),
  { t: "8 पेटी,", kind: "fix" },
  ..."और Tata नमक light 1 किलो 2.5 बोरी। माल कल सुबह भेजना।"
    .split(" ")
    .map((t) => ({ t })),
];

export function VoiceOrderClip() {
  const video = useRef<HTMLVideoElement | null>(null);
  const stoppedByVisitor = useRef(false);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Plays only while it is on screen, and never by itself for a visitor who
  // asked their device for less motion.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stoppedByVisitor.current = true;
    }
    const seen = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stoppedByVisitor.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTime(video.current?.currentTime ?? 0), 100);
    return () => clearInterval(timer);
  }, [playing]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      stoppedByVisitor.current = false;
      v.play().catch(() => {});
    } else {
      stoppedByVisitor.current = true;
      v.pause();
    }
  };

  // Before the first play the whole sentence shows, so it reads without video.
  const started = time > 0;
  const said = !started
    ? WORDS.length
    : Math.round(((time - SPEAK_FROM) / (SPEAK_TO - SPEAK_FROM)) * WORDS.length);
  const speaking = started && time >= SPEAK_FROM && time < SPEAK_TO;
  const fixSaid = said > WORDS.findIndex((w) => w.kind === "fix");
  const step = STEPS.reduce((now, s, i) => (time >= s.from ? i : now), 0);

  return (
    <div className="mx-auto w-full max-w-[34rem]">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-0">
        {/* phone */}
        <div className="relative order-2 w-[15.5rem] shrink-0 sm:w-[17.5rem] lg:w-[15rem] xl:w-[17.5rem]">
          <div className="pointer-events-none absolute -inset-8 rounded-[4rem] bg-gradient-to-br from-[#7c3aed]/50 to-[#2563eb]/20 blur-3xl" />
          <div className="relative rounded-[2.6rem] bg-[#05060d] p-2.5 shadow-2xl shadow-black/60 ring-1 ring-white/20">
            <video
              ref={video}
              className="block aspect-[640/1348] w-full rounded-[2.05rem] bg-white object-cover"
              poster="/ai/voice-to-order-start.webp"
              width={640}
              height={1348}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Screen recording: a salesman speaks an order in Hindi and the OZZO app fills in the customer and three products"
              onSeeked={(e) => setTime(e.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src="/ai/voice-to-order.mp4" type="video/mp4" />
              <source src="/ai/voice-to-order.webm" type="video/webm" />
            </video>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause the recording" : "Play the recording"}
              className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-ink text-white shadow-lg transition-colors hover:bg-[#2a1c55]"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
            </button>
          </div>
        </div>

        {/* what the salesman says */}
        <div className="relative z-10 order-1 w-full max-w-[19rem] sm:-mr-2 sm:w-[15rem] lg:w-[12.5rem] xl:w-[15rem]">
          <div className="rounded-3xl bg-white p-5 text-foreground lg:p-4 xl:p-5 shadow-2xl shadow-black/50 sm:rounded-br-md">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-white transition-colors",
                  speaking ? "bg-[#ef4444]" : "bg-primary",
                )}
              >
                <Mic className="h-4 w-4" />
              </span>
              <p className="text-sm font-bold">Salesman says</p>
            </div>
            <p lang="hi" className="mt-3 text-[0.95rem] font-medium leading-relaxed">
              {WORDS.map((w, i) => (
                <span
                  key={i}
                  className={cn(
                    "transition-opacity duration-200",
                    i < said ? "opacity-100" : "opacity-15",
                    w.kind && "whitespace-nowrap",
                    w.kind === "cut" && fixSaid && "text-muted-foreground line-through decoration-[#ef4444] decoration-2",
                    w.kind === "fix" && i < said && "rounded-md bg-[#d9f7e8] px-1 font-bold text-[#0b6b45]",
                  )}
                >
                  {w.t}{" "}
                </span>
              ))}
            </p>
            <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
              5 peti became 8 while speaking.{" "}
              <span className="font-bold text-foreground">OZZO writes 8.</span>
            </p>
          </div>
        </div>
      </div>

      {/* where the recording is now */}
      <ol className="mt-7 grid grid-cols-3 gap-2">
        {STEPS.map((s, i) => (
          <li
            key={s.label}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-full border px-2 py-2 text-xs font-bold transition-colors duration-300",
              i === step && started
                ? "border-transparent bg-white text-ink"
                : "border-white/15 text-white/75",
            )}
          >
            <s.icon className="h-3.5 w-3.5 shrink-0" />
            {s.label}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-center text-xs leading-relaxed text-white/60">
        Real app screens and a real AI answer. Demo shop and prices. Speaking and waiting are shortened.
      </p>
    </div>
  );
}
