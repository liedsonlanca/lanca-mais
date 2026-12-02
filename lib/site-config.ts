// Domínio de produção. Sobrescreva com NEXT_PUBLIC_SITE_URL no ambiente de deploy.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lancamais.com" // [CONFIRMAR] deduzido do e-mail contato@lancamais.com
).replace(/[/]+$/, "");

export const siteConfig = {
  name: "LANÇA+",
  url: siteUrl,
  // Slogan oficial da marca — assinatura, usada no rodapé e na faixa da home.
  slogan: ["Somos movimento.", "Somos ideia em ação.", "Somos LANÇA+"],
  tagline: "Marketing que lança marcas para o próximo nível.",
  description:
    "Agência completa de marketing: marketing pessoal, marketing empresarial, audiovisual, consultoria, tráfego pago, identidade visual, desenvolvimento web e arquitetura.",
  whatsappNumber: "5583991060691", // (83) 99106-0691
  email: "contato@lancamais.com",
  instagram: "@lanca.mais",
  address: "Rua Epifânio Sobreira, 74, 2º andar, Centro",
  city: "Cajazeiras, PB",
  cnpj: "65.709.672/0001-16",
  tiktok: "@lancamais", // [TIKTOK], substitua pelo @ real
  /**
   * O fluxo do diagnóstico, no CRM da agência.
   *
   * Mora aqui porque é usado em dois lugares com necessidades diferentes: a
   * página /diagnostico o embute numa moldura do site, e a tela de espera
   * aponta para ele direto — ali o site está fechado, e qualquer caminho
   * interno devolveria a pessoa para a própria tela de espera.
   */
  diagnosticoUrl: "https://cliente.lancamais.com/flow/diagnostico",
};

/**
 * O blog está fora do ar, a pedido do cliente, até haver o que publicar.
 *
 * Uma chave só, e não código apagado: os textos, as páginas e a tela do
 * painel continuam de pé. Voltar é trocar false por true aqui, e nada mais.
 *
 * Ela governa a navegação, o rodapé, a seção da home, o sitemap, as próprias
 * páginas do blog (que respondem 404 enquanto isto for falso) e a alternância
 * de fundos da home, que muda quando uma seção some do meio.
 */
export const BLOG_ATIVO = false;

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/sobre", label: "Sobre" },
  ...(BLOG_ATIVO ? [{ href: "/blog", label: "Blog" }] : []),
  { href: "/diagnostico", label: "Diagnóstico" },
  { href: "/contato", label: "Contato" },
];

// Números de prova social — substitua pelos dados reais da agência antes de publicar.
// O campo valor é contado de 0 até o número quando a seção entra em cena.
export const stats = [
  { prefixo: "+", valor: 40, sufixo: "", label: "marcas atendidas" }, // [AJUSTAR]
  { prefixo: "+", valor: 10, sufixo: "", label: "nichos diferentes" }, // [AJUSTAR]
  { prefixo: "+", valor: 300, sufixo: "", label: "conteúdos por mês" }, // [AJUSTAR]
  // Oito desde 18/09/2026, quando a Gestão de Marketing virou duas. Este é só o
  // valor de reserva: o que aparece no site é o do painel, em Números.
  { prefixo: "", valor: 8, sufixo: "", label: "frentes integradas" },
];

// Depoimentos — substitua por depoimentos reais de clientes (com autorização).
export const testimonials = [
  {
    quote:
      "[Depoimento real do cliente sobre o resultado alcançado com a LANÇA+, ex: crescimento de seguidores, agenda cheia, reposicionamento da marca.]",
    name: "[Nome do cliente]",
    role: "[Nicho, ex: Clínica de estética]",
  },
  {
    quote:
      "[Depoimento real do cliente sobre o processo de trabalho, ex: organização, consistência do conteúdo, acompanhamento próximo.]",
    name: "[Nome do cliente]",
    role: "[Nicho, ex: Advocacia]",
  },
  {
    quote:
      "[Depoimento real do cliente sobre a diferença antes/depois de contratar a agência.]",
    name: "[Nome do cliente]",
    role: "[Nicho, ex: Imobiliária]",
  },
];

export const faq = [
  {
    question: "Em quanto tempo minha marca começa a publicar?",
    answer:
      "Cerca de 30 dias da assinatura à primeira publicação. Esse tempo é o que garante que a marca comece com direção definida e validada com você, em vez de sair no improviso. Presença digital sólida não nasce da pressa.",
  },
  {
    question: "Preciso contratar todos os serviços juntos?",
    answer:
      "Não. Cada frente pode ser contratada isoladamente, mas quando combinadas, garantimos que estratégia, conteúdo, tráfego e identidade andem alinhados, o que acelera o resultado.",
  },
  {
    question: "Como acompanho os resultados?",
    answer:
      "Você recebe relatórios periódicos de performance com as métricas que importam para o seu objetivo, e a estratégia é reajustada com base nesses dados, não em achismo.",
  },
  {
    question: "Vocês atendem meu nicho?",
    answer:
      "Atendemos negócios de todos os nichos: saúde, estética, direito, imóveis, gastronomia, moda, educação, fitness, varejo e mais. Cada segmento exige leitura própria de mercado, inclusive restrições regulatórias, e isso faz parte do nosso processo.",
  },
  {
    question: "O que acontece na primeira conversa?",
    answer:
      "Você conta o momento atual da sua marca e nós fazemos um diagnóstico inicial da sua presença digital, sem compromisso. A partir daí, recomendamos o melhor ponto de partida.",
  },
];

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  bullets: string[];
};

// Os três serviços em evidência na home, na ordem em que aparecem. Os outros
// ficam atrás do botão "Conhecer outros serviços", na página de serviços.
export const SERVICOS_EM_DESTAQUE = [
  "marketing-pessoal",
  "marketing-empresarial",
  "audiovisual",
];

// A ordem daqui é a ordem em todo lugar que lista os serviços (página de
// serviços, rodapé, formulário de contato): os três em destaque vêm primeiro.
//
// Marketing Pessoal e Marketing Empresarial substituíram a Gestão de Marketing
// em 18/09/2026. Os textos dos dois foram escritos pela equipe do site a partir
// do que a Gestão dizia, e esperam a revisão da agência antes do lançamento.
export const services: Service[] = [
  {
    slug: "marketing-pessoal",
    name: "Marketing Pessoal",
    shortDescription:
      "Para profissionais que querem ser a referência da própria área.",
    description:
      "Para médicos, advogados, dentistas, arquitetos e todo profissional em que a pessoa é a marca. Construímos a sua autoridade no digital com estratégia, conteúdo e imagem à altura do seu trabalho, para que o paciente ou cliente já chegue confiando em você.",
    bullets: [
      "Posicionamento da sua marca pessoal",
      "Linha editorial e calendário mensal",
      "Produção de conteúdo com você no centro",
      "Monitoramento de métricas e reajuste contínuo",
    ],
  },
  {
    slug: "marketing-empresarial",
    name: "Marketing Empresarial",
    shortDescription:
      "Para empresas que querem ser escolhidas antes do primeiro contato.",
    description:
      "Cuidamos do planejamento, da produção e da publicação do conteúdo da sua empresa de ponta a ponta, com linha editorial definida, calendário mensal e acompanhamento constante de resultados. Sua empresa não posta por postar: cada conteúdo tem um objetivo dentro de uma estratégia maior.",
    bullets: [
      "Perfil estratégico completo da empresa",
      "Calendário editorial mensal",
      "Produção de conteúdo para Instagram, TikTok e demais canais",
      "Monitoramento de métricas e reajuste contínuo de estratégia",
    ],
  },
  {
    slug: "audiovisual",
    name: "Audiovisual",
    shortDescription:
      "Produção de vídeo de ponta a ponta, do roteiro à edição final.",
    description:
      "Roteiro, captação e edição para Reels, vídeos institucionais, depoimentos e campanhas, sempre alinhados à linha editorial da marca.",
    bullets: [
      "Roteirização com e sem teleprompter",
      "Captação em estúdio ou externa",
      "Edição, motion graphics e trilha sonora",
      "Formatos otimizados para cada plataforma",
    ],
  },
  {
    slug: "consultoria",
    name: "Assessoria e Consultoria em Marketing",
    shortDescription:
      "Diagnóstico e direcionamento estratégico para times internos.",
    description:
      "Para marcas que já têm equipe própria mas precisam de direção estratégica, auditoria de presença digital e um olhar externo especializado para destravar resultados.",
    bullets: [
      "Auditoria completa de perfil e concorrência",
      "Diagnóstico de posicionamento e oportunidades",
      "Mentoria e direcionamento para equipes internas",
      "Planos de ação priorizados por impacto",
    ],
  },
  {
    slug: "trafego-pago",
    name: "Tráfego Pago",
    shortDescription:
      "Anúncios no Meta Ads que transformam visualização em cliente.",
    description:
      "Gestão completa de campanhas no Meta Ads (Instagram e Facebook), do planejamento ao relatório: público certo, criativos da própria agência, conversas no WhatsApp e acompanhamento diário.",
    bullets: [
      "Planejamento, público e configuração das campanhas",
      "Criativos testados em Feed, Stories e Reels",
      "Otimização e acompanhamento diário",
      "Relatório mensal com os próximos passos",
    ],
  },
  {
    slug: "identidade-visual",
    name: "Identidade Visual",
    shortDescription: "Construção de marca sólida, do logotipo ao manual completo.",
    description:
      "Desenvolvimento de identidade visual completa, logotipo, paleta, tipografia e aplicações, para marcas que estão nascendo ou que precisam de reposicionamento.",
    bullets: [
      "Naming e conceito de marca",
      "Logotipo e sistema visual",
      "Manual de marca completo",
      "Aplicações para redes sociais, impresso e ambientes",
    ],
  },
  {
    slug: "desenvolvimento-web",
    name: "Desenvolvimento Web",
    shortDescription: "Sites e sistemas que traduzem a marca em experiência digital.",
    description:
      "Criação de sites institucionais, landing pages e sistemas sob medida, com foco em performance, conversão e consistência com a identidade da marca.",
    bullets: [
      "Sites institucionais e landing pages",
      "Landing pages de campanha e captação de leads",
      "Otimização de performance e SEO técnico",
      "Manutenção e evolução contínua",
    ],
  },
  {
    slug: "arquitetura",
    name: "Arquitetura",
    shortDescription: "Projetos que unem identidade de marca e espaço físico.",
    description:
      "Projetos arquitetônicos e de interiores para negócios que querem que o espaço físico comunique a mesma identidade construída nas redes, de consultórios a lojas e escritórios.",
    bullets: [
      "Projeto arquitetônico e de interiores",
      "Consultoria de identidade aplicada ao espaço físico",
      "Acompanhamento de obra e execução",
      "Projetos comerciais e corporativos",
    ],
  },
];

// Nichos atendidos. Aparecem na fileira de baixo da abertura da home, no lugar
// em que a referência põe logos de clientes: logos a LANÇA+ ainda não pode
// mostrar (ver lib/clients.ts), e nicho é afirmação que ela pode fazer.
export const nichos = [
  "Saúde",
  "Estética",
  "Direito",
  "Imóveis",
  "Gastronomia",
  "Moda",
  "Educação",
  "Fitness",
  "Varejo",
  "Arquitetura",
  "Pet",
  "Tecnologia",
];
