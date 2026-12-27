"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, X } from "lucide-react";

/**
 * Home hero: the brand film, full screen.
 *
 * The background is the film without its words, always silent, because
 * browsers refuse to start sound on their own. "Watch with sound" opens the
 * full film. Phones get their own upright cut, not a crop of the wide one.
 *
 * "The AI SFA that fills itself" is a description, not a "first" claim: other
 * Indian products also sell voice entry (checked 2026-12-27). Keep it so.
 */
export function FilmHero() {
  const loop = useRef<HTMLVideoElement | null>(null);
  const film = useRef<HTMLVideoElement | null>(null);
  const box = useRef<HTMLDialogElement | null>(null);
  const [moving, setMoving] = useState(false);

  // Chosen here, so a phone never downloads the wide file and a visitor who
  // asked for less motion downloads neither.
  useEffect(() => {
    const v = loop.current;
    if (!v) return;
    const upright = window.matchMedia("(max-width: 767px)").matches;
    v.src = upright ? "/film/loop-phone.mp4" : "/film/loop.mp4";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  }, []);

  const watch = () => {
    loop.current?.pause();
    box.current?.showModal();
    const f = film.current;
    if (!f) return;
    // Set inside the click: that is what lets the browser start with sound.
    if (!f.src) f.src = "/film/ozzo-film.mp4";
    f.currentTime = 0;
    f.play().catch(() => {});
  };
  const closed = () => {
    film.current?.pause();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      loop.current?.play().catch(() => {});
    }
  };
  const toggle = () => {
    const v = loop.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="relative flex h-[100svh] min-h-[36rem] flex-col justify-end overflow-hidden bg-black text-white">
      <picture>
        <source media="(max-width: 767px)" srcSet="/film/poster-phone.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/film/poster.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video
        ref={loop}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setMoving(true)}
        onPause={() => setMoving(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${moving ? "opacity-100" : "opacity-0"}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.92)_0%,rgba(0,0,0,.55)_32%,transparent_58%)] md:bg-[linear-gradient(75deg,rgba(0,0,0,.88)_0%,rgba(0,0,0,.45)_36%,transparent_62%)]" />

      <div className="relative z-10 mx-auto w-full max-w-[90rem] px-6 pb-12 md:px-14 md:pb-20">
        <h1 className="ozzo-display animate-fade-up max-w-[11ch] text-[3.25rem] leading-[0.96] sm:text-7xl lg:text-[6.5rem]">
          The AI SFA that <span className="ozzo-gradient-bright">fills itself</span>
        </h1>
        <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
          <button
            type="button"
            onClick={watch}
            className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-white py-2 pl-2 pr-6 text-base font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(120deg,#1b6bff,#8a2bff_55%,#ff3bd4)] text-white">
              <Play className="h-4 w-4 translate-x-px fill-current" />
            </span>
            Watch with sound
          </button>
          <Link
            href="/book-demo"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/35 bg-black/25 px-6 py-[0.95rem] text-base font-bold text-white transition-colors hover:border-white"
          >
            Book a free demo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-label={moving ? "Pause the background film" : "Play the background film"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-white/75 transition-colors hover:text-white"
          >
            {moving ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <dialog
        ref={box}
        onClose={closed}
        aria-label="OZZO film"
        className="m-0 h-full max-h-none w-full max-w-none bg-black p-0 text-white backdrop:bg-black"
      >
        <video
          ref={film}
          preload="none"
          playsInline
          controls
          onEnded={() => box.current?.close()}
          className="h-full w-full object-contain"
        />
        <button
          type="button"
          onClick={() => box.current?.close()}
          aria-label="Close the film"
          className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/30"
        >
          <X className="h-6 w-6" />
        </button>
      </dialog>
    </section>
  );
}
