"use client";

import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionTitle from "@/components/ui/SectionTitle";
import { site } from "@/lib/site";

export default function Sobre() {
  return (
    <section id="sobre" className="section-pad shop-grid overflow-x-hidden">
      <div className="container-main grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <RevealOnScroll direction="left">
            <SectionTitle
              eyebrow="Sobre nós"
              title="Mais do que produzir adesivos, criamos soluções visuais que ajudam marcas e negócios a se destacarem."
              description={`${site.shortName} trabalha com adesivos de decoração, envelopamento de frotas, cenografia, banners e lonas em ${site.city}.`}
              stickerColor="magenta"
            />
          </RevealOnScroll>
          <div className="grid gap-4 sm:grid-cols-2">
            <RevealOnScroll delay={100} direction="peel">
              <div className="sticker sticker-peel bg-cyan p-5 transition hover:-translate-y-1">
                <p className="display text-2xl text-ink">Produção visual</p>
                <p className="mt-2 text-sm text-ink/70">
                  Do conceito à aplicação, com atenção ao material e ao acabamento.
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={180} direction="peel">
              <div
                className="sticker sticker-peel bg-ink p-5 text-white transition hover:-translate-y-1"
                style={{ transform: "rotate(1.5deg)" }}
              >
                <p className="display text-2xl text-vinyl">Presença de marca</p>
                <p className="mt-2 text-sm text-white/70">
                  Peças pensadas para chamar atenção no ponto certo.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        <RevealOnScroll direction="right" delay={120}>
          <div className="relative">
            <div className="sticker group relative aspect-[4/5] overflow-hidden border-[5px] border-magenta bg-ink">
              <Image
                src="/images/sobre/estudio.jpg"
                alt="Ambiente de produção e comunicação visual"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width:1024px) 100vw, 45vw"
              />
            </div>
            <div className="absolute -bottom-5 left-0 hidden w-36 rotate-[-7deg] overflow-hidden border-[5px] border-vinyl shadow-sticker transition hover:rotate-[-3deg] sm:block md:-left-4 md:w-40">
              <div className="relative aspect-square">
                <Image
                  src="/images/portfolio/04.jpg"
                  alt="Detalhe de projeto"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
