"use client";

import { useEffect, useRef, useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { processSteps } from "@/lib/site";

const stepColors = ["text-cyan", "text-magenta", "text-vinyl", "text-lime"];
const stepBg = ["bg-cyan", "bg-magenta", "bg-vinyl", "bg-lime"];

export default function ComoFunciona() {
  const sectionRef = useRef<HTMLElement>(null);
  const [built, setBuilt] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const update = () => {
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight;
      const start = view * 0.9;
      const end = view * 0.35;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.min(1, Math.max(0, raw));
      const count = progress <= 0 ? 0 : Math.min(processSteps.length, Math.ceil(progress * processSteps.length));
      setBuilt((prev) => Math.max(prev, count));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={sectionRef} className="section-pad overflow-x-hidden bg-white">
      <div className="container-main">
        <SectionTitle
          eyebrow="Como funciona"
          title="Do primeiro contato à aplicação."
          description="Um fluxo simples para transformar a sua ideia em comunicação visual."
          align="center"
          stickerColor="lime"
        />

        <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-12 hidden h-[3px] overflow-hidden bg-ink/10 xl:block">
            <div
              className="h-full bg-gradient-to-r from-cyan via-magenta to-lime transition-all duration-500 ease-out"
              style={{ width: `${(built / processSteps.length) * 100}%` }}
            />
          </div>

          {processSteps.map((step, index) => {
            const isBuilt = index < built;
            const isFocus = hovered === index || (hovered === null && isBuilt && index === built - 1);

            return (
              <article
                key={step.step}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={`relative sticker sticker-peel bg-paper p-6 transition-all duration-500 ${
                  isBuilt ? "pointer-events-auto" : "pointer-events-none"
                } ${isFocus && isBuilt ? "z-10 shadow-sticker-hover" : "shadow-sticker"}`}
                style={{
                  opacity: isBuilt ? 1 : 0,
                  transform: isBuilt
                    ? `translateY(${isFocus ? -8 : 0}px) rotate(${index % 2 === 0 ? -2 : 2}deg) scale(${
                        isFocus ? 1.03 : 1
                      })`
                    : `translateY(48px) rotate(${index % 2 === 0 ? -10 : 10}deg) scale(0.9)`,
                  transitionDelay: `${index * 40}ms`,
                }}
              >
                <span className={`mb-3 inline-flex h-3 w-3 rounded-full ${stepBg[index % stepBg.length]}`} />
                <span className={`display block text-5xl ${stepColors[index % stepColors.length]}`}>
                  {step.step}
                </span>
                <h3 className="display mt-4 text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                {isFocus && isBuilt ? (
                  <span className="mt-4 inline-block bg-ink px-2 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-vinyl">
                    Etapa atual
                  </span>
                ) : (
                  <span className="mt-4 inline-block h-[26px]" aria-hidden="true" />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
