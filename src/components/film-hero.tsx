"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Home hero: the brand film, full screen, playing by itself.
 *
 * It tries to start with sound. Browsers mostly refuse that on a first visit,
 * so it then starts silent and the sound icon turns it on. A visitor who turns
 * the sound off keeps it off next time.
 *
 * The big words are page text, not part of the picture, so they stay sharp and
 * fit every screen. Their times are seconds in the film: re-time them when the
 * film is cut again.
 *
 * "The AI SFA that fills itself" is a description, not a "first" claim: other
 * Indian products also sell voice entry (checked 2026-12-27). Keep it so.
 */
const WORDS = [
  { from: 6.0, to: 7.7, text: "Say it." },
  { from: 10.5, to: 11.9, text: "Booked." },
  { from: 14.0, to: 15.8, text: "Sold." },
  { from: 16.5, to: 19.8, text: "Snap it." },
  { from: 23.0, to: 25.6, text: "Hit it." },
];
/** The headline shows while the voice speaks and again with the logo. */
const HEADLINE_UNTIL = 5.7;
const HEADLINE_FROM = 28;
const MUTED_KEY = "ozzo-film-muted";

const BIG =
  "ozzo-display text-[2.8rem] leading-[0.96] sm:text-7xl xl:text-[6.5rem] transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none";

function savedMuted() {
  try {
    return localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    return false;
  }
}

export function FilmHero() {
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
    v.src = window.matchMedia("(max-aspect-ratio: 1/1)").matches ? "/film/film-phone.mp4" : "/film/film-wide.mp4";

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
    const tick = setInterval(() => {
      if (!v.paused) setTime(v.currentTime);
    }, 100);
    return () => {
      seen.disconnect();
      clearInterval(tick);
      v.pause();
    };
  }, []);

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

  const headline = !started || time < HEADLINE_UNTIL || time >= HEADLINE_FROM;

  return (
    <section className="relative flex h-[100svh] min-h-[36rem] flex-col justify-end overflow-hidden bg-black text-white">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet="/film/poster-phone.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/film/poster.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[85%_50%] xl:object-[62%_50%]" />
      </picture>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-label="OZZO film: a spoken order fills a form on the phone and is booked, a photo of a handwritten order list becomes an order, routes light up a city and a sales target reaches 100%"
        onPlaying={() => setStarted(true)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover object-[85%_50%] xl:object-[62%_50%] transition-opacity duration-500",
          started ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.9)_0%,rgba(0,0,0,.5)_30%,transparent_54%)] md:bg-[linear-gradient(75deg,rgba(0,0,0,.85)_0%,rgba(0,0,0,.4)_34%,transparent_58%)]" />

      <div className="relative z-10 mx-auto w-full max-w-[90rem] px-6 pb-12 md:px-14 md:pb-20">
        {/* Names the category for search engines; the headline alone does not. */}
        <p className="mb-4 text-sm font-semibold text-white/75 md:text-base">
          Sales force automation for field teams
        </p>
        <div className="grid items-end">
          <h1
            className={cn(
              BIG,
              "col-start-1 row-start-1 max-w-[11ch]",
              headline ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0",
            )}
          >
            The AI SFA that <span className="ozzo-gradient-bright">fills itself</span>
          </h1>
          {WORDS.map((w) => {
            const on = started && time >= w.from && time < w.to;
            return (
              <p
                key={w.text}
                aria-hidden="true"
                className={cn(
                  BIG,
                  "pointer-events-none col-start-1 row-start-1 whitespace-nowrap text-6xl sm:text-7xl lg:text-6xl xl:text-[8.5rem]",
                  on ? "translate-y-0 opacity-100" : time >= w.to ? "-translate-y-8 opacity-0" : "translate-y-10 opacity-0",
                )}
              >
                {w.text}
              </p>
            );
          })}
        </div>
        <div className="mt-8 flex items-center justify-between gap-4 md:mt-10">
          <Link
            href="/book-demo"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-4 text-base font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Book a free demo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          {started && (
            <button
              type="button"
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
