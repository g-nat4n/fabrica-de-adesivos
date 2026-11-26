"use client";

import { useMemo, useState } from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCarousel from "@/components/ui/ProjectCarousel";
import { portfolio, portfolioCategories } from "@/lib/site";
import { getInstagramUrl, WHATSAPP_ORCAMENTO_URL, hasInstagram, hasWhatsApp } from "@/lib/links";

export default function Portfolio() {
  const [category, setCategory] = useState<(typeof portfolioCategories)[number]>("Todos");

  const items = useMemo(() => {
    if (category === "Todos") return portfolio;
    return portfolio.filter((item) => item.category === category);
  }, [category]);

  return (
    <section id="portfolio" className="section-pad relative overflow-x-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 cmyk-stripes opacity-40" />
      <div className="container-main relative">
        <RevealOnScroll>
          <SectionTitle
            eyebrow="Portfólio"
            title="Cada projeto é uma nova forma de destacar uma marca."
            description="Trabalhos reais do Instagram da Fábrica do Adesivo CWB."
            stickerColor="cyan"
            light
          />
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <div className="mb-8 flex flex-wrap gap-2">
            {portfolioCategories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-[3px] border-2 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.14em] transition hover:-translate-y-0.5 ${
                  category === item
                    ? "border-vinyl bg-vinyl text-ink"
                    : "border-white/15 bg-transparent text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={140} direction="scale">
          <ProjectCarousel items={items} />
        </RevealOnScroll>

        <RevealOnScroll delay={180}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
            <p className="max-w-xl text-white/65">
              Quer ver como a sua marca pode aparecer? Peça um orçamento e vamos construir a próxima aplicação.
            </p>
            <a
              href={hasInstagram ? getInstagramUrl() : hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-vinyl"
            >
              Ver todos os projetos
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
