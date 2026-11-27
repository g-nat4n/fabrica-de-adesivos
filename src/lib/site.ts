export const site = {
  name: "Fábrica do Adesivo CWB",
  shortName: "Fábrica do Adesivo",
  tagline: "Comunicação visual que cola na memória",
  description:
    "Adesivos de decoração, envelopamento de frotas, cenografia, banners e lonas em Curitiba.",
  city: "Curitiba — PR",
  phone: "" as string,
  /** Link oficial do Instagram (wa.me/message). */
  whatsappLink: "https://wa.me/message/Y724TU5X5LNMF1",
  whatsapp: "" as string,
  email: "" as string,
  address: "" as string,
  addressComplement: "" as string,
  cep: "" as string,
  hours: "" as string,
  instagramHandle: "fabricadoadesivocwb",
  mapsEmbedUrl: "" as string,
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Curitiba+PR",
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

export const differentials = [
  {
    title: "Projetos personalizados",
    description: "Cada peça é pensada para a identidade e o espaço da sua marca.",
  },
  {
    title: "Qualidade de impressão",
    description: "Acabamento nítido, cores fiéis e materiais adequados ao uso.",
  },
  {
    title: "Acabamento profissional",
    description: "Corte, aplicação e instalação com atenção aos detalhes.",
  },
  {
    title: "Atendimento especializado",
    description: "Orientação clara do briefing à entrega do projeto visual.",
  },
  {
    title: "Soluções para comércios",
    description: "Decoração, frotas, cenografia e sinalização para empresas.",
  },
] as const;

export const services = [
  {
    id: "paredes-vitrines",
    title: "Paredes e vitrines",
    description: "Adesivagem de paredes e vitrines com impacto visual para lojas, campanhas e ambientes comerciais.",
    image: "/images/servicos/paredes-vitrines/01.jpg",
    images: [
      "/images/servicos/paredes-vitrines/01.jpg",
      "/images/servicos/paredes-vitrines/02.jpg",
      "/images/servicos/paredes-vitrines/03.jpg",
      "/images/servicos/paredes-vitrines/04.jpg",
      "/images/servicos/paredes-vitrines/05.jpg",
      "/images/servicos/paredes-vitrines/06.jpg",
      "/images/servicos/paredes-vitrines/07.jpg",
      "/images/servicos/paredes-vitrines/08.jpg",
      "/images/servicos/paredes-vitrines/09.jpg",
      "/images/servicos/paredes-vitrines/10.jpg",
      "/images/servicos/paredes-vitrines/11.jpg",
      "/images/servicos/paredes-vitrines/12.jpg",
      "/images/servicos/paredes-vitrines/13.jpg",
      "/images/servicos/paredes-vitrines/14.jpg",
    ],
    category: "Decoração",
  },
  {
    id: "envelopamento",
    title: "Envelopamento de frotas",
    description: "Veículos e frotas com comunicação visual completa, resistente e de alto impacto.",
    image: "/images/servicos/envelopamento/01.jpg",
    images: [
      "/images/servicos/envelopamento/01.jpg",
      "/images/servicos/envelopamento/02.jpg",
      "/images/servicos/envelopamento/03.jpg",
      "/images/servicos/envelopamento/04.jpg",
      "/images/servicos/envelopamento/05.jpg",
      "/images/servicos/envelopamento/06.jpg",
      "/images/servicos/envelopamento/07.jpg",
      "/images/servicos/envelopamento/08.jpg",
      "/images/servicos/envelopamento/09.jpg",
      "/images/servicos/envelopamento/10.jpg",
      "/images/servicos/envelopamento/11.jpg",
      "/images/servicos/envelopamento/12.jpg",
    ],
    category: "Envelopamento",
  },
  {
    id: "fachadas",
    title: "Fachadas de ACM, Lona e Totens",
    description: "Fachadas em ACM, lonas de grande formato e totens para dar presença e leitura à marca na rua.",
    image: "/images/servicos/fachadas/01.jpg",
    images: [
      "/images/servicos/fachadas/01.jpg",
      "/images/servicos/fachadas/02.jpg",
      "/images/servicos/fachadas/03.jpg",
      "/images/servicos/fachadas/04.jpg",
      "/images/servicos/fachadas/05.jpg",
      "/images/servicos/fachadas/06.jpg",
      "/images/servicos/fachadas/07.jpg",
      "/images/servicos/fachadas/08.jpg",
      "/images/servicos/fachadas/09.jpg",
      "/images/servicos/fachadas/10.jpg",
      "/images/servicos/fachadas/11.jpg",
      "/images/servicos/fachadas/12.jpg",
      "/images/servicos/fachadas/13.jpg",
    ],
    category: "Fachadas",
  },
  {
    id: "letreiros",
    title: "Letreiros",
    description: "Letras caixa, placas e identificação visual em acrílico, PVC e aplicação premium.",
    image: "/images/servicos/letreiros/01.jpg",
    images: [
      "/images/servicos/letreiros/01.jpg",
      "/images/servicos/letreiros/02.jpg",
      "/images/servicos/letreiros/03.jpg",
      "/images/servicos/letreiros/04.jpg",
      "/images/servicos/letreiros/05.jpg",
      "/images/servicos/letreiros/06.jpg",
      "/images/servicos/letreiros/07.jpg",
      "/images/servicos/letreiros/08.jpg",
      "/images/servicos/letreiros/09.jpg",
      "/images/servicos/letreiros/10.jpg",
      "/images/servicos/letreiros/11.jpg",
      "/images/servicos/letreiros/12.jpg",
    ],
    category: "Letreiros",
  },
] as const;

export const portfolio = [
  {
    id: "p1",
    title: "Projeto em grande formato",
    category: "Banners",
    image: "/images/portfolio/01.jpg",
    span: "wide",
  },
  {
    id: "p2",
    title: "Aplicação visual",
    category: "Decoração",
    image: "/images/portfolio/02.jpg",
    span: "tall",
  },
  {
    id: "p3",
    title: "Envelopamento",
    category: "Envelopamento",
    image: "/images/portfolio/03.jpg",
    span: "square",
  },
  {
    id: "p4",
    title: "Ambiente adesivado",
    category: "Decoração",
    image: "/images/portfolio/04.jpg",
    span: "wide",
  },
  {
    id: "p5",
    title: "Comunicação visual",
    category: "Cenografia",
    image: "/images/portfolio/05.jpg",
    span: "square",
  },
  {
    id: "p6",
    title: "Projeto de frota",
    category: "Envelopamento",
    image: "/images/portfolio/06.jpg",
    span: "tall",
  },
  {
    id: "p7",
    title: "Banner e lona",
    category: "Banners",
    image: "/images/portfolio/07.jpg",
    span: "square",
  },
  {
    id: "p8",
    title: "Produção visual",
    category: "Cenografia",
    image: "/images/portfolio/08.jpg",
    span: "wide",
  },
] as const;

export const portfolioCategories = [
  "Todos",
  "Decoração",
  "Envelopamento",
  "Cenografia",
  "Banners",
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Entre em contato",
    description: "Fale conosco pelo WhatsApp e conte o que sua marca precisa comunicar.",
  },
  {
    step: "02",
    title: "Apresente sua ideia",
    description: "Envie referências, medidas e o objetivo do projeto.",
  },
  {
    step: "03",
    title: "Desenvolvemos a solução",
    description: "Definimos materiais, layout e o melhor caminho visual.",
  },
  {
    step: "04",
    title: "Produzimos e aplicamos",
    description: "Produção e aplicação quando contratada, com acabamento profissional.",
  },
] as const;
