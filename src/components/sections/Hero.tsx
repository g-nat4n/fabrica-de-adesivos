"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Sticker from "@/components/ui/Sticker";
import { WHATSAPP_ORCAMENTO_URL, hasWhatsApp } from "@/lib/links";

export default function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const unlock = () => setReady(true);
    window.addEventListener("site-intro-done", unlock);
    const fallback = window.setTimeout(unlock, 3200);
    return () => {
      window.removeEventListener("site-intro-done", unlock);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden bg-ink pt-[76px] md:pt-[84px]">
      <div className="absolute inset-0">
        <Image
          src="/images/portfolio/03.jpg"
          alt="Trabalho real da Fábrica do Adesivo CWB"
          fill
          priority
          className="object-cover object-center opacity-90"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(14,14,14,0.92)_0%,rgba(14,14,14,0.78)_42%,rgba(14,14,14,0.28)_100%)]" />
        <div className="absolute inset-0 cmyk-stripes opacity-70" />
        <div className="absolute -left-10 top-24 h-40 w-40 rounded-full bg-cyan/30 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-magenta/25 blur-3xl" />
      </div>

      <div className="container-main relative flex min-h-[calc(100svh-5.25rem)] flex-col justify-end gap-10 pb-14 pt-16 md:justify-center md:pb-20">
        <div
          className={`max-w-3xl transition duration-700 ${
            ready ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Sticker color="vinyl" rotate={-4} className={ready ? "anim-peel" : ""}>
              Fábrica do Adesivo CWB
            </Sticker>
            <Sticker color="cyan" rotate={5} className={ready ? "anim-peel" : ""}>
              Curitiba
            </Sticker>
          </div>

          <p className="mb-4 display text-[clamp(2.8rem,9vw,6.4rem)] text-white">
            FÁBRICA DO
            <span className="block text-vinyl">ADESIVO</span>
          </p>

          <h1 className="max-w-2xl text-xl font-extrabold uppercase leading-tight tracking-[0.02em] text-white md:text-3xl">
            Transformamos ideias em comunicação visual.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Adesivos de decoração, envelopamento de frotas, cenografia, banners e lonas para destacar sua marca.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#portfolio" className="btn btn-vinyl">
              Conheça nossos trabalhos
            </a>
            <a
              href={hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato"}
              target={hasWhatsApp ? "_blank" : undefined}
              rel={hasWhatsApp ? "noopener noreferrer" : undefined}
              className="btn btn-ghost border-white text-white hover:bg-white hover:text-ink"
            >
              Solicite um orçamento
            </a>
          </div>
        </div>

        <div
          className={`pointer-events-none absolute bottom-8 right-0 hidden w-[280px] transition duration-700 lg:block xl:w-[320px] ${
            ready ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div
            className="sticker sticker-peel overflow-hidden bg-white p-2.5"
            style={{ transform: "rotate(3deg)" }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/portfolio/01.jpg"
                alt="Projeto da Fábrica do Adesivo"
                fill
                className="object-cover"
                sizes="320px"
              />
            </div>
            <div className="flex items-center justify-between px-1 pt-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">Projeto real</p>
              <span className="bg-magenta px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white">
                IG
              </span>
            </div>
          </div>
          <div className="absolute -left-8 -top-5">
            <Sticker color="lime" rotate={-12}>
              Colado
            </Sticker>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-4 bg-vinyl" />
    </section>
  );
}
