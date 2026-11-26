"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { portfolio } from "@/lib/site";
import Lightbox from "./Lightbox";

type Item = (typeof portfolio)[number];

type ProjectCarouselProps = {
  items: readonly Item[];
};

export default function ProjectCarousel({ items }: ProjectCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [active, setActive] = useState<Item | null>(null);
  const [paused, setPaused] = useState(false);

  const loopItems = useMemo(() => {
    if (items.length === 0) return [];
    return [...items, ...items, ...items];
  }, [items]);

  useEffect(() => {
    offsetRef.current = 0;
    const track = trackRef.current;
    if (track) track.style.transform = "translate3d(0,0,0)";
  }, [items]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length < 2) return;

    let last = performance.now();
    const speed = 0.55;

    const tick = (now: number) => {
      const delta = now - last;
      last = now;

      if (!paused) {
        offsetRef.current += speed * delta * 0.06;
        const loopWidth = track.scrollWidth / 3;
        if (loopWidth > 0 && offsetRef.current >= loopWidth) {
          offsetRef.current -= loopWidth;
        }
        track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [items, paused]);

  const nudge = (direction: -1 | 1) => {
    offsetRef.current += direction * 360;
    const track = trackRef.current;
    if (!track) return;
    const loopWidth = track.scrollWidth / 3;
    if (loopWidth > 0) {
      if (offsetRef.current < 0) offsetRef.current += loopWidth;
      if (offsetRef.current >= loopWidth) offsetRef.current -= loopWidth;
    }
    track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
  };

  return (
    <>
      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="mb-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            className="rounded-full border-2 border-white/20 bg-white/5 p-3 text-white transition hover:border-vinyl hover:bg-vinyl hover:text-ink"
            aria-label="Projeto anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            className="rounded-full border-2 border-white/20 bg-white/5 p-3 text-white transition hover:border-vinyl hover:bg-vinyl hover:text-ink"
            aria-label="Próximo projeto"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden py-2">
          <div ref={trackRef} className="flex w-max gap-4 will-change-transform">
            {loopItems.map((item, index) => (
              <button
                key={`${item.id}-${index}`}
                type="button"
                onClick={() => setActive(item)}
                className="group relative h-[320px] w-[min(78vw,360px)] shrink-0 overflow-hidden text-left md:h-[420px] md:w-[400px]"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width:768px) 78vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent transition group-hover:from-ink/95" />
                <span className="pointer-events-none absolute inset-[3px] z-20 border-[3px] border-transparent transition duration-300 group-hover:border-vinyl" />
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-vinyl">
                    {item.category}
                  </p>
                  <p className="mt-2 display text-2xl text-white">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {active ? (
        <Lightbox src={active.image} alt={active.title} onClose={() => setActive(null)} />
      ) : null}
    </>
  );
}
