export const SITE = {
  brand: "PST Manutenção e Refrigeração",
  instagram: "https://www.instagram.com/pstmanutencao/",
  contact: {
    whatsappNumber: "5535998114760",
    email: "",
    city: "Lavras",
    state: "MG",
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
  works: [
    {
      id: "lavadora-higienizacao",
      src: "",
      alt: "Foto de lavadora higienizada — adicione sua foto em public/images/trabalhos/",
      caption: "Higienização de lavadora",
      category: "Higienização",
    },
    {
      id: "reparo-lavadora",
      src: "",
      alt: "Foto de reparo de lavadora — adicione sua foto em public/images/trabalhos/",
      caption: "Reparo de lavadora",
      category: "Lavadora",
    },
    {
      id: "geladeira",
      src: "",
      alt: "Foto de manutenção de geladeira — adicione sua foto em public/images/trabalhos/",
      caption: "Manutenção de geladeira",
      category: "Refrigeração",
    },
    {
      id: "micro-ondas",
      src: "",
      alt: "Foto de manutenção de micro-ondas — adicione sua foto em public/images/trabalhos/",
      caption: "Manutenção de micro-ondas",
      category: "Micro-ondas",
    },
  ],
  beforeAfter: {
    beforeSrc: "",
    afterSrc: "",
    beforeAlt: "Interior de lavadora antes da higienização",
    afterAlt: "Interior de lavadora depois da higienização",
  },
  about: {
    name: "Pablo Torres",
    photo: "/images/pablo.jpg",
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
      "Orçamento sem compromisso",
      "Atendimento em Lavras/MG",
    ],
    stats: [
      { value: 1, prefix: "0", suffix: "", label: "técnico responsável" },
      { value: 6, prefix: "0", suffix: "", label: "frentes de serviço" },
      { value: 35, prefix: "", suffix: "", label: "DDD de Lavras" },
    ],
  },
  email: {
    subjectPrefix: "Pedido de serviço — PST Manutenção",
  },
} as const;

export type ServiceId = (typeof SITE.services)[number]["id"];
export type Service = (typeof SITE.services)[number];
