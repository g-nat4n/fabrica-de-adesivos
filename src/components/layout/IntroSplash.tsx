"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Phase = "ready" | "drop" | "press" | "stuck" | "reveal" | "done";

export default function IntroSplash() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [mounted, setMounted] = useState(false);

  const finish = () => {
    setPhase("done");
    document.body.style.overflow = "";
    window.dispatchEvent(new CustomEvent("site-intro-done"));
  };

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";

    const timers = [
      window.setTimeout(() => setPhase("drop"), 180),
      window.setTimeout(() => setPhase("press"), 950),
      window.setTimeout(() => setPhase("stuck"), 1450),
      window.setTimeout(() => setPhase("reveal"), 2400),
      window.setTimeout(finish, 3300),
    ];

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.body.style.overflow = "";
    };
  }, []);

  if (!mounted || phase === "done") return null;

  const showRipple = phase === "press" || phase === "stuck";
  const label =
    phase === "ready" || phase === "drop"
      ? "Preparando adesivo"
      : phase === "press"
        ? "Colando..."
        : phase === "stuck"
          ? "Colado"
          : "Entrando";

  return (
    <div
      className={`intro-splash fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink ${
        phase === "reveal" ? "intro-splash-exit" : ""
      }`}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 shop-grid opacity-[0.08]" />
      <div className="pointer-events-none absolute inset-0 cmyk-stripes opacity-45" />
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-8 h-80 w-80 rounded-full bg-magenta/25 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-vinyl/20 blur-3xl" />

      <span
        className={`intro-mini absolute left-[8%] top-[18%] hidden rotate-[-14deg] sm:inline-flex ${
          phase !== "ready" ? "intro-mini-in" : "opacity-0"
        }`}
        style={{ animationDelay: "0.25s" }}
      >
        CWB
      </span>
      <span
        className={`intro-mini intro-mini-cyan absolute right-[10%] top-[22%] hidden rotate-[10deg] sm:inline-flex ${
          phase !== "ready" ? "intro-mini-in" : "opacity-0"
        }`}
        style={{ animationDelay: "0.4s" }}
      >
        Curitiba
      </span>
      <span
        className={`intro-mini intro-mini-magenta absolute bottom-[16%] left-[12%] hidden rotate-[8deg] sm:inline-flex ${
          phase === "stuck" || phase === "reveal" ? "intro-mini-in" : "opacity-0"
        }`}
      >
        Comunicação visual
      </span>

      <div className="relative">
        <div
          className={`intro-backing absolute inset-[-18px] rounded-[6px] bg-white/10 ${
            phase === "ready" ? "opacity-0" : "intro-backing-in"
          }`}
        />

        {showRipple ? <span className="intro-ripple" /> : null}

        <div
          className={`intro-sticker relative ${
            phase === "ready"
              ? "opacity-0"
              : phase === "drop"
                ? "intro-sticker-drop"
                : phase === "press"
                  ? "intro-sticker-press"
                  : phase === "stuck"
                    ? "intro-sticker-hold"
                    : "intro-sticker-peel-away"
          }`}
        >
          <div className="sticker sticker-peel relative w-[min(82vw,360px)] overflow-hidden bg-vinyl p-4 shadow-sticker-hover">
            <div className="intro-shine pointer-events-none absolute inset-0" />

            <div className="relative mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-[3px] border-ink bg-ink sm:h-36 sm:w-36">
              <Image
                src="/images/logo/logo.jpg"
                alt=""
                fill
                className="object-cover"
                sizes="144px"
                priority
              />
            </div>

            <p className="display text-center text-[clamp(1.9rem,6.5vw,2.85rem)] uppercase leading-[0.92] text-ink">
              Fábrica do
              <span className="mt-1 block text-[1.05em]">Adesivo</span>
            </p>
            <p className="mt-3 text-center text-[11px] font-extrabold uppercase tracking-[0.22em] text-ink/70">
              CWB · Comunicação visual
            </p>

            <span
              className={`absolute -right-2 -top-2 rotate-12 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white transition duration-300 ${
                phase === "stuck" || phase === "reveal" ? "bg-ink text-vinyl" : "bg-magenta"
              }`}
            >
              {phase === "stuck" || phase === "reveal" ? "Colado" : "Colando"}
            </span>

            <span className="intro-corner absolute -left-1 -top-1 h-10 w-10" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          {(["drop", "press", "stuck", "reveal"] as const).map((step, index) => {
            const order = ["drop", "press", "stuck", "reveal"] as const;
            const current = order.indexOf(phase === "ready" ? "drop" : phase);
            const active = index <= current;
            return (
              <span
                key={step}
                className={`h-1.5 w-6 rounded-full transition duration-300 ${
                  active ? "bg-vinyl" : "bg-white/20"
                }`}
              />
            );
          })}
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">{label}</p>
        <button
          type="button"
          onClick={finish}
          className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35 transition hover:text-white/70"
        >
          Pular intro
        </button>
      </div>
    </div>
  );
}
