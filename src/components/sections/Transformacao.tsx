"use client";

import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Sticker from "@/components/ui/Sticker";
import SectionTitle from "@/components/ui/SectionTitle";

const impacts = [
  {
    title: "Presença na rua",
    text: "A fachada e a vitrine passam a comunicar a marca antes mesmo do cliente entrar.",
    color: "bg-vinyl text-ink",
    rotate: -2,
  },
  {
    title: "Identidade forte",
    text: "Cores, formas e aplicações certas deixam o negócio reconhecível e memorável.",
    color: "bg-cyan text-ink",
    rotate: 2,
  },
  {
    title: "Espaço transformado",
    text: "Ambientes ganham leitura visual clara, com acabamento profissional e impacto imediato.",
    color: "bg-magenta text-white",
    rotate: -1,
  },
];

export default function Transformacao() {
  return (
    <section className="section-pad relative overflow-x-hidden bg-paper">
      <div className="pointer-events-none absolute right-4 top-16 hidden md:block">
        <Sticker color="lime" rotate={8} float>
          Impacto visual
        </Sticker>
      </div>

      <div className="container-main">
        <RevealOnScroll>
          <SectionTitle
            eyebrow="Transformação"
            title="O impacto da comunicação visual no espaço."
            description="Quando a marca ganha forma no ambiente, o negócio deixa de passar despercebido."
            stickerColor="magenta"
          />
        </RevealOnScroll>

        <div className="grid gap-5 md:grid-cols-3">
          {impacts.map((item, index) => (
            <RevealOnScroll key={item.title} delay={index * 120} direction="peel">
              <article
                className={`sticker sticker-peel p-6 transition duration-300 hover:-translate-y-2 hover:shadow-sticker-hover md:p-7 ${item.color}`}
                style={{ transform: `rotate(${item.rotate}deg)` }}
              >
                <h3 className="display text-3xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed opacity-85 md:text-base">{item.text}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
