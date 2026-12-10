export const SITE = {
  brand: "PST Manutenção e Refrigeração",
  shortName: "PST Manutenção",
  url: "https://pstmanutencao.com.br",
  instagram: "https://www.instagram.com/pstmanutencao/",
  seo: {
    title: "Conserto de máquina de lavar em Lavras MG | PST Manutenção e Refrigeração",
    description:
      "Conserto de máquina de lavar, tanquinho, geladeira, freezer, micro-ondas e purificador de água em Lavras, MG, e higienização de lavadoras. Atendimento direto com Pablo Torres, técnico em Eletrotécnica.",
    // Lançamento do domínio próprio. Atualize quando o conteúdo principal mudar.
    lastModified: "2026-12-10T19:30:00-03:00",
  },
  credit: {
    name: "Auge Creative",
    site: "https://augecreativeagencia.com.br",
    instagram: "https://www.instagram.com/augecreative.agc/",
    whatsapp:
      "https://wa.me/5535998106530?text=Ol%C3%A1!%20Vi%20o%20site%20da%20PST%20Manuten%C3%A7%C3%A3o%20e%20quero%20falar%20com%20a%20Auge%20Creative.",
  },
  contact: {
    whatsappNumber: "5535998114760",
    phoneDisplay: "(35) 99811-4760",
    phoneE164: "+5535998114760",
    city: "Lavras",
    state: "MG",
    // Mesma área de cobertura cadastrada no Perfil da Empresa no Google.
    serviceArea: ["Lavras", "Ijaci", "Ribeirão Vermelho"],
  },
  hero: {
    eyebrow: "Assistência técnica em Lavras, MG",
    headlineLines: ["Seu aparelho", "de volta", "à rotina."],
    rotatingAppliances: ["lavadora", "geladeira", "micro-ondas", "tanquinho", "freezer"],
    description:
      "Conserto e cuidado para os eletrodomésticos da sua casa, com atendimento direto do técnico responsável.",
  },
  services: [
    {
      id: "lavadora",
      title: "Máquina de lavar",
      shortTitle: "Lavadora",
      description: "Diagnóstico e manutenção para a lavadora voltar à rotina da casa.",
      icon: "washer",
      items: [
        "Não liga ou não inicia o ciclo",
        "Não enche, não drena ou apresenta vazamento",
        "Não centrifuga ou deixa as roupas encharcadas",
        "Barulho, vibração ou movimentação excessiva",
        "Troca de correia, bomba, placa e componentes",
      ],
    },
    {
      id: "tanquinho",
      title: "Tanquinho",
      shortTitle: "Tanquinho",
      description: "Conserto de tanquinhos e lavadoras semiautomáticas.",
      icon: "washer",
      items: [
        "Motor não funciona ou perde força",
        "Agitador parado ou com movimento irregular",
        "Vazamento de água",
        "Ruído ou vibração fora do normal",
        "Troca de timer, capacitor e peças de desgaste",
      ],
    },
    {
      id: "refrigeracao",
      title: "Geladeira e freezer",
      shortTitle: "Geladeira / freezer",
      description: "Avaliação de falhas de refrigeração para geladeiras e freezers.",
      icon: "fridge",
      items: [
        "Não gela ou congela em excesso",
        "Freezer não congela",
        "Vazamento de água ou formação de gelo",
        "Barulho constante ou motor que não desliga",
        "Avaliação de termostato, ventilação e componentes",
      ],
    },
    {
      id: "micro-ondas",
      title: "Micro-ondas",
      shortTitle: "Micro-ondas",
      description: "Diagnóstico para falhas de aquecimento e funcionamento.",
      icon: "microwave",
      items: [
        "Liga, mas não esquenta",
        "Prato não gira",
        "Faisca ou apresenta ruído diferente",
        "Painel ou teclas não respondem",
        "Avaliação de placa e componentes elétricos",
      ],
    },
    {
      id: "purificador",
      title: "Purificador de água",
      shortTitle: "Purificador",
      description: "Manutenção para recuperar o funcionamento do purificador.",
      icon: "water",
      items: [
        "Água não sai ou sai com pouca pressão",
        "Vazamento no aparelho ou nas conexões",
        "Refrigeração da água não funciona",
        "Ruído ou funcionamento intermitente",
        "Avaliação de conexões e componentes",
      ],
    },
    {
      id: "higienizacao",
      title: "Higienização de lavadora",
      shortTitle: "Higienização",
      description: "Limpeza interna para ajudar a remover resíduos e odores.",
      icon: "sparkle",
      items: [
        "Higienização interna da lavadora",
        "Remoção de resíduos acumulados",
        "Limpeza preventiva do conjunto",
        "Orientação de cuidados de uso",
      ],
    },
  ],
  beforeAfter: {
    showcaseSrc: "/images/trabalhos/cuba-lavadora-antes-depois.png",
    beforeSrc: "",
    afterSrc: "",
    beforeAlt: "Interior de lavadora antes da higienização",
    afterAlt: "Interior de lavadora depois da higienização",
  },
  about: {
    name: "Pablo Torres",
    photo: "/images/pablo.jpeg",
    photoVersion: "20261202185426",
    intro:
      "Sou Pablo Torres, técnico em Eletrotécnica e responsável pela PST Manutenção. Meu trabalho é entender o problema, explicar as opções e cuidar do reparo com atenção.",
    closing:
      "Atendo em Lavras, Minas Gerais, com contato direto do início ao fim do serviço.",
    qualifications: [
      "Formação técnica em Eletrotécnica",
      "Atendimento direto com o técnico responsável",
      "Conserto e higienização de eletrodomésticos",
    ],
    trust: [
      "Conversa direto com o técnico",
      "Orçamento claro antes do serviço",
      "Atendimento em Lavras/MG",
    ],
    stats: [
      { value: 1, prefix: "0", suffix: "", label: "técnico responsável" },
      { value: 6, prefix: "0", suffix: "", label: "frentes de serviço" },
      { value: 35, prefix: "", suffix: "", label: "DDD de Lavras" },
    ],
  },
} as const;

export type ServiceId = (typeof SITE.services)[number]["id"];
export type Service = (typeof SITE.services)[number];
