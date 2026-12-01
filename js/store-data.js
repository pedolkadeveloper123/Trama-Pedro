/**
 * ============================================================================
 * CONFIGURAÇÃO EDITÁVEL DA LOJA — trama.pedro
 * Edite aqui seu WhatsApp, textos, serviços, preços e projetos do portfólio
 * sem precisar mexer na estrutura HTML ou na lógica do carrinho.
 * ============================================================================
 */

window.STORE_CONFIG = {
  brandName: "trama.pedro",
  ownerName: "Pedro",
  // IMPORTANTE: Substitua pelo seu número real com DDI (55) + DDD + número, só dígitos:
  whatsappNumber: "5561986193142",
  instagramHandle: "@trama.pedro",
  instagramUrl: "https://instagram.com/",
  email: "oi@trama.pedro.br",
  city: "Brasília, DF • Atendimento online para todo o Brasil",
  currency: "BRL",
  // Estrutura pronta para futura ativação de link de pagamento (Mercado Pago / Stripe / Asaas)
  paymentGateway: {
    enabled: false,
    providerLabel: "Pix direto ou link de pagamento enviado no WhatsApp"
  }
};

window.SERVICES_CATALOG = [
  {
    id: "pack-start-instagram",
    category: "social",
    categoryLabel: "Redes Sociais",
    badge: "Porta de entrada",
    badgeStyle: "entry",
    title: "Pack Start Instagram (6 Artes)",
    description: "Ideal para destravar o perfil com visual organizado e pronto para postar sem quebrar a cabeça.",
    price: 290,
    priceNote: "pagamento único • entrega em 3 dias úteis",
    image: "assets/img/srv-social-pack.svg",
    includes: [
      "4 posts estratégicos para feed (1080x1350)",
      "2 sequências de stories promocionais",
      "Sugestão de legenda e CTA para cada peça",
      "Até 2 rodadas de ajuste incluídas"
    ]
  },
  {
    id: "criativos-anuncios",
    category: "ads",
    categoryLabel: "Anúncios & Tráfego",
    badge: "Mais pedido",
    badgeStyle: "popular",
    title: "Kit Criativos que Convertem",
    description: "Peças pensadas para chamar atenção nos primeiros segundos e levar cliques para seu WhatsApp ou loja.",
    price: 380,
    priceNote: "pagamento único • entrega em 4 dias úteis",
    image: "assets/img/srv-ads-creative.svg",
    includes: [
      "4 conceitos visuais diferentes de anúncio",
      "Adaptação dupla: Feed (4:5) + Story (9:16)",
      "2 variações de headline para teste",
      "Copy direta focada em ação"
    ]
  },
  {
    id: "cardapio-catalogo-digital",
    category: "comercial",
    categoryLabel: "Material Comercial",
    badge: "Prático",
    badgeStyle: "entry",
    title: "Cardápio ou Catálogo Digital",
    description: "Organize seus produtos ou serviços em um material leve, bonito e fácil de abrir no celular.",
    price: 420,
    priceNote: "pagamento único • entrega em 5 dias úteis",
    image: "assets/img/srv-digital-menu.svg",
    includes: [
      "Até 8 páginas estruturadas para celular",
      "PDF leve com botões clicáveis para WhatsApp",
      "Destaque visual para itens campeões de venda",
      "Arquivo pronto para enviar no atendimento"
    ]
  },
  {
    id: "sprint-campanha",
    category: "comercial",
    categoryLabel: "Campanha & Promoção",
    badge: "Lançamento rápido",
    badgeStyle: "default",
    title: "Sprint de Campanha & Flyer",
    description: "Para datas comemorativas, inaugurações, promoções relâmpago ou divulgação local com agilidade.",
    price: 490,
    priceNote: "pagamento único • entrega em 4 dias úteis",
    image: "assets/img/srv-promo-kit.svg",
    includes: [
      "4 artes de feed + 4 stories da campanha",
      "1 flyer digital e fechado para impressão",
      "Padronização visual de toda a oferta",
      "Entrega organizada em pasta no Drive"
    ]
  },
  {
    id: "identidade-express",
    category: "branding",
    categoryLabel: "Identidade Visual",
    badge: "Essencial",
    badgeStyle: "default",
    title: "Identidade Visual Express",
    description: "Para quem está começando ou quer sair do improviso com uma marca coerente, limpa e reconhecível.",
    price: 890,
    priceNote: "50% entrada + 50% entrega • 7 dias úteis",
    image: "assets/img/srv-brand-kit.svg",
    includes: [
      "Logotipo principal + versão reduzida",
      "Paleta de cores e combinação tipográfica",
      "Mini guia prático de aplicação",
      "Avatar para redes + 3 templates editáveis"
    ]
  },
  {
    id: "combo-recorrente",
    category: "recorrente",
    categoryLabel: "Acompanhamento Mensal",
    badge: "Melhor custo-benefício",
    badgeStyle: "popular",
    title: "Plano Criativo Contínuo",
    description: "Seu braço direito criativo no mês: entregas semanais previsíveis sem precisar reexplicar tudo do zero.",
    price: 1190,
    priceNote: "mensal • vagas limitadas para manter qualidade",
    image: "assets/img/srv-monthly-partner.svg",
    includes: [
      "16 peças mensais (posts e carrosséis)",
      "12 stories comerciais distribuídos no mês",
      "4 criativos adaptados para anúncios",
      "Alinhamento direto comigo toda semana"
    ]
  }
];

window.PORTFOLIO_ITEMS = [
  {
    title: "Torra de Bairro — Cafeteria & Padaria",
    conceptLabel: "Projeto Conceitual",
    summary: "Estudo de identidade visual, embalagem simples e cardápio digital pensado para leitura rápida no balcão e no WhatsApp.",
    image: "assets/img/port-cafe.svg",
    tags: ["Identidade Visual", "Cardápio Digital", "Direção Criativa"]
  },
  {
    title: "Pulso Treino — Estúdio Funcional",
    conceptLabel: "Projeto Conceitual",
    summary: "Sistema de posts educativos e criativos de captação para aula experimental, com hierarquia forte e visual direto.",
    image: "assets/img/port-studio-fit.svg",
    tags: ["Criativos Ads", "Carrosséis", "Campanha Local"]
  },
  {
    title: "Clínica Clarear — Odontologia & Saúde",
    conceptLabel: "Projeto Conceitual",
    summary: "Comunicação visual limpa e humana para quebrar a frieza comum da área da saúde e facilitar agendamentos.",
    image: "assets/img/port-odonto.svg",
    tags: ["Social Media", "Posicionamento", "Templates"]
  }
];

window.FAQ_ITEMS = [
  {
    q: "Não tenho nada planejado ainda. Posso contratar mesmo assim?",
    a: "Com certeza. A maioria dos projetos começa com uma ideia solta ou uma necessidade prática, como 'preciso divulgar meu serviço melhor'. Você me conta o básico e eu estruturo a parte criativa."
  },
  {
    q: "Como funciona o pagamento?",
    a: "Nos pacotes avulsos de entrada, o pagamento é feito via Pix antes do início da produção para reservar sua vaga na agenda. Em projetos maiores (como Identidade Visual Express), trabalhamos com 50% na entrada e 50% na entrega final."
  },
  {
    q: "E se eu precisar ajustar algum detalhe nas artes?",
    a: "Todo serviço inclui até 2 rodadas de ajustes sem custo adicional. Como alinhamos a direção antes de produzir, os ajustes costumam ser rápidos e pontuais."
  },
  {
    q: "Em quanto tempo recebo meu material?",
    a: "Depende do pacote escolhido: pacotes menores levam de 3 a 5 dias úteis após o envio das informações iniciais. Projetos de identidade visual levam em média 7 dias úteis."
  },
  {
    q: "Vou falar com uma equipe de atendimento ou direto com você?",
    a: "Direto comigo, Pedro. Sem intermediários, sem telefone sem fio e sem respostas robóticas."
  }
];
