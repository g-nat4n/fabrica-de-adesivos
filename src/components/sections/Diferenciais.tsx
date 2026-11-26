"use client";

import { CheckCircle2 } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { differentials } from "@/lib/site";

const accents = ["bg-vinyl", "bg-cyan", "bg-magenta text-white", "bg-lime", "bg-ink text-vinyl"];

export default function Diferenciais() {
  return (
    <section className="relative overflow-x-hidden bg-paper py-16 md:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-3">
        <span className="flex-1 bg-cyan" />
        <span className="flex-1 bg-magenta" />
        <span className="flex-1 bg-vinyl" />
        <span className="flex-1 bg-lime" />
      </div>

      <div className="container-main">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {differentials.map((item, index) => (
            <RevealOnScroll key={item.title} delay={index * 90} direction="peel">
              <article
                className="sticker sticker-peel bg-white p-5 transition duration-300 hover:-translate-y-2 hover:shadow-sticker-hover"
                style={{ transform: `rotate(${index % 2 === 0 ? -1.5 : 1.5}deg)` }}
              >
                <span
                  className={`mb-4 inline-flex h-9 w-9 items-center justify-center rounded-[3px] ${accents[index % accents.length]}`}
                >
                  <CheckCircle2 className="h-5 w-5" strokeWidth={2.25} />
                </span>
                <h3 className="display text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
