import Hero from "@/components/sections/Hero";
import Diferenciais from "@/components/sections/Diferenciais";
import Servicos from "@/components/sections/Servicos";
import Portfolio from "@/components/sections/Portfolio";
import Transformacao from "@/components/sections/Transformacao";
import Sobre from "@/components/sections/Sobre";
import ComoFunciona from "@/components/sections/ComoFunciona";
import CtaOrcamento from "@/components/sections/CtaOrcamento";
import Contato from "@/components/sections/Contato";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Diferenciais />
      <Servicos />
      <Portfolio />
      <Transformacao />
      <Sobre />
      <ComoFunciona />
      <CtaOrcamento />
      <Contato />
    </>
  );
}
