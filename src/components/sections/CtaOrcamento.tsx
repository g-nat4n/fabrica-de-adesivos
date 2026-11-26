"use client";

import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Sticker from "@/components/ui/Sticker";
import { WHATSAPP_ORCAMENTO_URL, hasWhatsApp } from "@/lib/links";

export default function CtaOrcamento() {
  return (
    <section className="relative overflow-hidden bg-vinyl py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 cmyk-stripes opacity-50" />
      <div className="pointer-events-none absolute left-3 top-10 sm:left-4">
        <Sticker color="ink" rotate={-8} float>
          Orçamento
        </Sticker>
      </div>
      <div className="pointer-events-none absolute bottom-12 right-3 sm:right-4">
        <Sticker color="magenta" rotate={10} float>
          WhatsApp
        </Sticker>
      </div>
      <div className="pointer-events-none absolute right-1/4 top-8 hidden md:block">
        <Sticker color="cyan" rotate={-4}>
          Resposta rápida
        </Sticker>
      </div>

      <div className="container-main relative text-center">
        <RevealOnScroll direction="scale">
          <p className="display text-[clamp(3rem,8vw,6rem)] text-ink">
            SEU PROJETO
            <span className="block">MERECE DESTAQUE.</span>
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={100}>
          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-ink/75 md:text-lg">
            Conte sua ideia para nós e descubra como podemos transformar seu espaço ou sua marca.
          </p>
        </RevealOnScroll>
        <RevealOnScroll delay={180} direction="peel">
          <a
            href={hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato"}
            target={hasWhatsApp ? "_blank" : undefined}
            rel={hasWhatsApp ? "noopener noreferrer" : undefined}
            className="btn btn-primary mt-9"
          >
            Solicitar orçamento pelo WhatsApp
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
