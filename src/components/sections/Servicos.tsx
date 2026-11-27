"use client";

import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";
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

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <RevealOnScroll
              key={service.id}
              delay={(index % 3) * 100}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <ServiceCard
                title={service.title}
                description={service.description}
                image={service.image}
                images={service.images}
                index={index}
                frameClass={frames[index % frames.length]}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
