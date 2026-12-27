"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CLIP_ALT, type ClipId } from "@/lib/ai-features";

/**
 * One short silent clip (900 x 900, 6 seconds) that plays while it is on
 * screen. The file is fetched only when the visitor gets near it. With data
 * saver or reduced motion on, the still picture stays.
 *
 * Without `onDone` it loops. With it, the clip plays once and says so.
 */
export function Clip({
  id,
  className,
  onDone,
}: {
  id: ClipId;
  className?: string;
  onDone?: () => void;
}) {
  const video = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    setPlaying(false);
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        v.src = `/clips/${id}.mp4`;
        near.disconnect();
        seen.observe(v);
      },
      { rootMargin: "400px 0px" },
    );
    const seen = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    near.observe(v);
    return () => {
      near.disconnect();
      seen.disconnect();
      v.pause();
    };
  }, [id]);

  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-[2rem] bg-[#14103a] shadow-2xl shadow-[#4c1dff]/25 ring-1 ring-white/10",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/clips/${id}.webp`}
        alt={CLIP_ALT[id]}
        width={720}
        height={720}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={video}
        muted
        playsInline
        loop={!onDone}
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        onEnded={onDone}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
          playing ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
