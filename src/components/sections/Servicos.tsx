"use client";

import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionTitle from "@/components/ui/SectionTitle";
import { services } from "@/lib/site";

const frames = ["border-vinyl", "border-cyan", "border-magenta", "border-lime", "border-vinyl", "border-cyan"];

export default function Servicos() {
  return (
    <section id="servicos" className="section-pad shop-grid overflow-x-hidden">
      <div className="container-main">
        <RevealOnScroll>
          <SectionTitle
            eyebrow="Serviços"
            title="Soluções visuais para marcas que querem ser vistas."
            description="Do adesivo à frota: produção com cara de estúdio e aplicação pensada para chamar atenção."
          />
        </RevealOnScroll>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <RevealOnScroll
              key={service.id}
              delay={(index % 3) * 100}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <article
                className={`group relative min-h-[380px] overflow-hidden border-[5px] bg-ink transition duration-500 hover:-translate-y-2 hover:shadow-sticker-hover ${frames[index % frames.length]}`}
                style={{ transform: `rotate(${index % 2 === 0 ? -0.6 : 0.6}deg)` }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent transition group-hover:from-ink/95" />
                <div className="absolute left-4 top-4">
                  <span className="inline-block bg-ink px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-vinyl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition duration-500 group-hover:translate-y-0">
                  <h3 className="display text-3xl text-white">{service.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
                    {service.description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
