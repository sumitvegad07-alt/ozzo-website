"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { FILMS, type FilmId } from "@/lib/films";
import { cn } from "@/lib/utils";

/**
 * A film, full screen, that opens the page and plays by itself.
 *
 * Sound is on by default. Browsers refuse sound until the visitor has clicked,
 * tapped or pressed a key somewhere on the site (scrolling does not count), so
 * when that happens the film starts silent and the sound comes on with the
 * first click, tap or key. After one click the films on the next pages start
 * with sound at once. A visitor who turns the sound off keeps it off.
 *
 * "The AI SFA that fills itself" on the home page is a description, not a
 * "first" claim: other Indian products also sell voice entry (checked
 * 2026-12-27). Keep it so.
 */
const MUTED_KEY = "ozzo-film-muted";

const BIG =
  "ozzo-display text-[2.8rem] leading-[0.96] sm:text-7xl xl:text-[6.5rem] transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none";

/** Keeps each word in the empty left third of the film, on any wide screen. */
function wordSize(text: string) {
  const longest = Math.max(...text.split("\n").map((line) => line.length));
  if (longest > 10) return "lg:text-[4.6vw] xl:text-[4.6vw]";
  return longest > 8 ? "lg:text-[5.6vw] xl:text-[5.6vw]" : "lg:text-[7vw] xl:text-[7vw]";
}

function savedMuted() {
  try {
    return localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    return false;
  }
}

export function FilmHero({
  film,
  category,
  headline: title,
  categoryIsHeading = false,
  children,
}: {
  film: FilmId;
  /** Names the category for people and search engines. */
  category: string;
  headline: React.ReactNode;
  /** Makes the category line the page's h1 instead of the big line. */
  categoryIsHeading?: boolean;
  /** Extra links beside the demo button. */
  children?: React.ReactNode;
}) {
  const { alt, words, headlineUntil, headlineFrom } = FILMS[film];
  const file = film === "home" ? "film" : film;
  const video = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // A visitor who asked their device for less motion keeps the still picture.
    // So does one with data saver on: the film is several megabytes.
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Chosen here, so an upright screen never downloads the wide file.
    v.src = window.matchMedia("(max-aspect-ratio: 1/1)").matches ? `/film/${file}-phone.mp4` : `/film/${file}-wide.mp4`;

    let left = false;
    const start = async () => {
      if (left) return;
      try {
        await v.play();
      } catch {
        if (left || v.muted) return;
        v.muted = true;
        v.play().catch(() => {});
      }
    };
    v.muted = savedMuted();
    // Stops, sound included, once the visitor scrolls past it.
    const seen = new IntersectionObserver(
      ([e]) => {
        left = !e.isIntersecting;
        if (left) v.pause();
        else start();
      },
      { threshold: 0.25 },
    );
    seen.observe(v);
    // The browser held the sound back: give it at the first click, tap or key.
    const EVENTS = ["pointerup", "keydown"] as const;
    const unlock = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-film-sound]")) return;
      if (e instanceof KeyboardEvent && ["Escape", "Tab", "Shift", "Control", "Alt", "Meta"].includes(e.key)) return;
      EVENTS.forEach((n) => window.removeEventListener(n, unlock));
      if (savedMuted()) return;
      v.muted = false;
      if (!left) start();
    };
    if (!v.muted) EVENTS.forEach((n) => window.addEventListener(n, unlock));
    const tick = setInterval(() => {
      if (!v.paused) setTime(v.currentTime);
    }, 100);
    return () => {
      seen.disconnect();
      clearInterval(tick);
      EVENTS.forEach((n) => window.removeEventListener(n, unlock));
      v.pause();
    };
  }, [file]);

  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    try {
      localStorage.setItem(MUTED_KEY, v.muted ? "1" : "0");
    } catch {
      // Private browsing: the choice lasts for this visit only.
    }
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  const headline = !started || time < headlineUntil || time >= headlineFrom;

  const Category = categoryIsHeading ? "h1" : "p";
  const Big = categoryIsHeading ? "p" : "h1";

  return (
    <section
      data-film-hero=""
      className="relative flex h-[100svh] min-h-[36rem] flex-col justify-end overflow-hidden bg-black text-white"
    >
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={film === "home" ? "/film/poster-phone.webp" : `/film/${film}-phone.webp`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={film === "home" ? "/film/poster.webp" : `/film/${film}-wide.webp`} alt="" className="absolute inset-0 h-full w-full object-cover object-[85%_50%] xl:object-[62%_50%]" />
      </picture>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-label={alt}
        onPlaying={() => setStarted(true)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-[85%_50%] xl:object-[62%_50%] transition-opacity duration-500",
          started ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.9)_0%,rgba(0,0,0,.5)_30%,transparent_54%)] md:bg-[linear-gradient(75deg,rgba(0,0,0,.85)_0%,rgba(0,0,0,.4)_34%,transparent_58%)]" />

      <div className="film-text relative z-10 w-full px-6 pb-12 md:px-[4vw] md:pb-20">
        <Category className="mb-4 text-sm font-semibold text-white/75 md:text-base">{category}</Category>
        <div className="grid items-end">
          <Big
            className={cn(
              BIG,
              "col-start-1 row-start-1 max-w-[11ch]",
              headline ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0",
            )}
          >
            {title}
          </Big>
          {words.map((w) => {
            const on = started && time >= w.from && time < w.to;
            return (
              <p
                key={w.text}
                aria-hidden="true"
                className={cn(
                  BIG,
                  "pointer-events-none col-start-1 row-start-1 self-end whitespace-nowrap text-6xl sm:text-7xl lg:whitespace-pre lg:text-6xl",
                  film === "home" ? "xl:text-[8.5rem]" : wordSize(w.text),
                  on ? "translate-y-0 opacity-100" : time >= w.to ? "-translate-y-8 opacity-0" : "translate-y-10 opacity-0",
                )}
              >
                {w.text}
              </p>
            );
          })}
        </div>
        <div className="mt-8 flex items-center justify-between gap-4 md:mt-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/book-demo"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-4 text-base font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Book a free demo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {children}
          </div>
          {started && (
            <button
              type="button"
              data-film-sound=""
              onClick={toggleSound}
              aria-label={muted ? "Turn the sound on" : "Turn the sound off"}
              className="mr-16 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white transition-colors hover:border-white md:mr-20"
            >
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
