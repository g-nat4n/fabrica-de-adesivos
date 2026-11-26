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
    id: "decoracao",
    title: "Adesivos de decoração",
    description: "Ambientes transformados com adesivos personalizados para paredes, vitrines e superfícies.",
    image: "/images/servicos/decoracao.jpg",
    category: "Decoração",
  },
  {
    id: "envelopamento",
    title: "Envelopamento de frotas",
    description: "Veículos e frotas com comunicação visual completa, resistente e de alto impacto.",
    image: "/images/servicos/envelopamento.jpg",
    category: "Envelopamento",
  },
  {
    id: "cenografia",
    title: "Cenografia",
    description: "Cenários e composições visuais para eventos, ativações e espaços comerciais.",
    image: "/images/servicos/cenografia.jpg",
    category: "Cenografia",
  },
  {
    id: "banners",
    title: "Banners e lonas",
    description: "Impressão em grande formato para divulgação, fachadas e ações promocionais.",
    image: "/images/servicos/banners.jpg",
    category: "Banners",
  },
  {
    id: "adesivos",
    title: "Adesivos personalizados",
    description: "Recorte e impressão sob medida para campanhas, marcas e aplicações especiais.",
    image: "/images/servicos/adesivos.jpg",
    category: "Decoração",
  },
  {
    id: "frotas",
    title: "Plotagem veicular",
    description: "Aplicação profissional em vans, caminhões e veículos comerciais.",
    image: "/images/servicos/frotas.jpg",
    category: "Envelopamento",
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
