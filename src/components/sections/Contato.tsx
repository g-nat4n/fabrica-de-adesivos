import SectionTitle from "@/components/ui/SectionTitle";
import { WHATSAPP_ORCAMENTO_URL, hasWhatsApp } from "@/lib/links";

export default function Contato() {
  const orcamentoHref = hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato";

  return (
    <section id="contato" className="section-pad bg-paper">
      <div className="container-main max-w-4xl">
        <SectionTitle
          eyebrow="Contato"
          title="Vamos conversar sobre o seu próximo projeto."
          description="Use os canais oficiais da empresa para solicitar orçamento e tirar dúvidas."
        />

        <a
          href={orcamentoHref}
          target={hasWhatsApp ? "_blank" : undefined}
          rel={hasWhatsApp ? "noopener noreferrer" : undefined}
          className="group relative mt-2 flex w-full items-center justify-center overflow-hidden border-[5px] border-ink bg-vinyl px-6 py-7 text-center shadow-sticker transition duration-300 hover:-translate-y-1 hover:shadow-sticker-hover sm:py-9"
        >
          <div className="pointer-events-none absolute inset-0 cmyk-stripes opacity-35" />
          <span className="display relative text-[clamp(1.8rem,5vw,3.4rem)] leading-none text-ink transition group-hover:scale-[1.02]">
            faça seu orçamento
          </span>
        </a>
      </div>
    </section>
  );
}
