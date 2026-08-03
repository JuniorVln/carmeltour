/**
 * Landing pages de caravanas fechadas (grupos com liderança própria).
 *
 * Diferente de `packages.ts` — que alimenta o catálogo público em /roteiros —
 * cada item aqui é uma PÁGINA DE VENDA de um grupo específico, com formulário
 * de captação próprio. É o modelo que se replica: para lançar uma nova
 * caravana, basta acrescentar um objeto neste array; a rota
 * /caravanas/<slug> passa a existir automaticamente.
 *
 * Fonte do conteúdo desta primeira: roteiro em PDF + card de venda enviados
 * pelo cliente em 31/07/2026.
 */

export interface CaravanaDia {
  /** Rótulo curto exibido na linha do tempo (ex.: "Dia 1"). */
  dia: string;
  titulo: string;
  /** Uma linha, para a lista resumida da página. */
  resumo: string;
  /** Texto completo, exibido no pop-up do roteiro. */
  descricao: string;
  locais: string[];
}

export interface CondicaoPagamento {
  nome: string;
  destaque: string;
  entrada: string;
  itens: string[];
}

export interface CaravanaFoto {
  src: string;
  alt: string;
  legenda: string;
}

export interface CaravanaFaq {
  question: string;
  answer: string;
}

export interface Caravana {
  slug: string;
  /** Rótulo pequeno acima do título no hero. */
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  lider?: { nome: string; cargo: string; foto?: string };
  duracao: string;
  /** Rótulo da saída (ex.: "Primeira quinzena de novembro de 2027"). */
  saida: string;
  saidaNota?: string;
  embarque: string;
  /** Cidade do embarque, exibida numa segunda linha. */
  embarqueCidade?: string;
  destinos: string[];
  heroImage: string;
  /** Duas ou mais imagens fazem o topo alternar em slideshow. */
  heroImages?: string[];
  heroImagePosition?: string;
  /** Vídeo do destino (arquivo em /public/videos). */
  video?: { src: string; poster: string; legenda: string };
  galeria: CaravanaFoto[];
  /** Arte oficial de divulgação, exibida na página e disponível para download. */
  arte?: { src: string; alt: string };
  pdfUrl?: string;
  destaques: string[];
  roteiro: CaravanaDia[];
  roteiroNota?: string;
  inclui: string[];
  naoInclui: string[];
  preco: string;
  precoDetalhe: string;
  precoNota?: string;
  cambioNota?: string;
  condicoes: CondicaoPagamento[];
  condicoesNota?: string;
  faq: CaravanaFaq[];
  whatsapp: string;
  /** Textos do formulário de captação. */
  formulario: {
    titulo: string;
    descricao: string;
    /** Habilita o campo de anexo de documento. */
    permitirDocumento: boolean;
    documentoAjuda: string;
  };
}

export const caravanas: Caravana[] = [
  {
    slug: "israel-apostolo-pedro-medina",
    eyebrow: "Caravana Profética",
    title: "Israel",
    subtitle:
      "Nove dias percorrendo a Terra Santa ao lado do Apóstolo Pedro Medina — da Galileia a Jerusalém, com os pés exatamente onde a Palavra aconteceu.",
    description:
      "Uma caravana profética conduzida do início ao fim com propósito: caminhar pelos lugares em que Jesus ensinou, chamou, curou e ressuscitou, e voltar diferente. Da beira do Mar da Galileia ao Jardim do Gólgota, cada dia foi montado para unir a leitura bíblica ao lugar em que ela aconteceu, com tempo reservado para louvor, comunhão e batismo nas águas do Rio Jordão.",
    lider: {
      nome: "Apóstolo Pedro Medina",
      cargo: "Liderança espiritual da caravana",
    },
    duracao: "9 dias",
    saida: "Primeira quinzena de novembro de 2027",
    saidaNota: "Data exata de ida e volta confirmada na abertura oficial do grupo.",
    embarque: "Aeroporto de Guarulhos (GRU)",
    embarqueCidade: "São Paulo",
    destinos: ["Israel"],
    heroImage: "/images/heroes/internal-jerusalem.png",
    // Slideshow do topo: a foto de Jerusalém alterna com a arte oficial do
    // Apóstolo Pedro Medina. A arte entra recortada na faixa de cima — o
    // original traz "CARAVANA PROFÉTICA ISRAEL" em corpo grande, que brigaria
    // com o título da própria página.
    heroImages: [
      "/images/heroes/internal-jerusalem.png",
      "/images/caravanas/israel-pedro-medina-hero.jpg",
    ],
    galeria: [
      {
        src: "/images/hero-jerusalem.jpg",
        alt: "Vista da cidade antiga de Jerusalém ao entardecer",
        legenda: "Jerusalém",
      },
      {
        src: "/images/card-israel.jpg",
        alt: "Paisagem da Terra Santa",
        legenda: "Terra Santa",
      },
    ],
    arte: {
      src: "/images/caravanas/israel-pedro-medina-card.jpg",
      alt: "Arte oficial da Caravana Profética Israel com o Apóstolo Pedro Medina",
    },
    pdfUrl: "/roteiros/caravana-profetica-israel-apostolo-pedro-medina.pdf",
    destaques: [
      "Batismo nas águas do Rio Jordão, em Yardenit",
      "Travessia de barco pelo Mar da Galileia",
      "Monte das Bem-Aventuranças, onde Jesus pregou o Sermão da Montanha",
      "Cafarnaum — a sinagoga e a casa da sogra de Pedro",
      "Monte Carmelo, da batalha de Elias contra os profetas de Baal",
      "Flutuação no Mar Morto",
      "Entrada triunfal em Jerusalém pelo Monte das Oliveiras",
      "Via Dolorosa a pé até o Gólgota e o sepulcro vazio",
      "Vale de Elá, cenário do confronto entre Davi e Golias",
      "Siló, onde permaneceu o Tabernáculo e Samuel ouviu o chamado",
    ],
    roteiro: [
      {
        dia: "Dia 1",
        titulo: "Chegada a Tel Aviv",
        resumo: "Recepção pelo nosso time, hospedagem em Nazareth e primeiro descanso em solo israelense.",
        descricao:
          "Chegada em Tel Aviv, recepção pelo nosso time, hospedagem em Nazareth, jantar e descanso.",
        locais: ["Tel Aviv", "Nazareth"],
      },
      {
        dia: "Dia 2",
        titulo: "Galileia — o ministério de Jesus e o batismo",
        resumo:
          "Caná, Bem-Aventuranças, Tabgha, Cafarnaum, travessia do Mar da Galileia, Yardenit e batismo.",
        descricao:
          "Bem-Aventuranças: local onde Jesus pregou o célebre Sermão da Montanha. Iremos em direção a Tabgha, à beira do Mar da Galileia, local chamado de Primado de Pedro, onde Jesus encontra os discípulos pescando após a ressurreição — o episódio é narrado no capítulo 21 do livro de João. Também nesse local aconteceu o milagre da multiplicação dos pães e peixes. Em seguida partiremos rumo ao quartel-general de Jesus em Cafarnaum, onde Cristo estabeleceu o seu centro ministerial. Visitaremos a sinagoga aonde ele ia todos os sábados e a casa da sogra de Pedro, onde Ele realizou o milagre de cura na sogra do pescador. À tarde faremos a travessia do Mar da Galileia, conhecendo o lago em torno do qual Jesus realizou a maior parte do seu ministério (Mt 4.12-25; Mt 8, 9 e 10). Finalizaremos o dia no Monte Carmelo, local da batalha dos profetas de Baal e o profeta Elias. Retorno ao hotel, jantar e descanso.",
        locais: [
          "Caná da Galileia",
          "Monte das Bem-Aventuranças",
          "Tabgha",
          "Cafarnaum",
          "Mar da Galileia",
          "Yardenit",
        ],
      },
      {
        dia: "Dia 3",
        titulo: "Do Monte Carmelo ao Mar Morto e a entrada triunfal",
        resumo:
          "Vale do Jordão, Jericó, Monte da Tentação, Fonte de Eliseu, Mar Morto e subida a Jerusalém.",
        descricao:
          "Seguiremos em uma jornada bíblica marcante pelo Monte Carmelo, local associado ao profeta Elias, e desceremos em direção ao Vale do Rio Jordão. Visitaremos Jericó, uma das cidades mais antigas do mundo, contemplando o Monte da Tentação e a Fonte de Eliseu. Em seguida, passaremos pelo local tradicional do batismo de Jesus no Rio Jordão e teremos tempo no Mar Morto, famoso por suas águas terapêuticas. Ao final, subiremos em direção a Jerusalém, relembrando o caminho da entrada triunfal de Jesus. Logo após conheceremos Qasr El Yahud, tradicionalmente conhecido como um dos possíveis pontos pelos quais os israelitas cruzaram o Rio Jordão ao chegarem à Terra Prometida (Josué 3), como o local onde o profeta Elias ascendeu ao céu (2 Reis 2.1-14) e onde possivelmente Jesus foi batizado. Subiremos o deserto da Judeia para a entrada triunfal no Monte das Oliveiras. Check-in, jantar e pernoite.",
        locais: [
          "Monte Carmelo",
          "Vale do Rio Jordão",
          "Jericó",
          "Monte da Tentação",
          "Fonte de Eliseu",
          "Mar Morto",
          "Qasr El Yahud",
        ],
      },
      {
        dia: "Dia 4",
        titulo: "Jerusalém — do Cenáculo à Cidade de Davi",
        resumo:
          "Monte Sião, Monte das Oliveiras, Getsêmani, Igreja de Caligantus, Cidade de Davi e Piscina de Siloé.",
        descricao:
          "Café da manhã no hotel e início da nossa visita em Jerusalém, começando no Monte Sião, onde conheceremos o cenáculo que recorda a última ceia de Jesus com seus discípulos. Na sequência prosseguiremos para o Monte das Oliveiras, onde apreciaremos uma magnífica vista da Cidade Santa. Desceremos a pé o caminho de Hosana até o Jardim do Getsêmani, com tempo para louvor. Na sequência visitaremos a igreja de Caligantus, local da prisão de Jesus. À tarde, Cidade de Davi e Piscina de Siloé.",
        locais: [
          "Monte Sião",
          "Cenáculo",
          "Monte das Oliveiras",
          "Getsêmani",
          "Igreja de Caligantus",
          "Cidade de Davi",
          "Piscina de Siloé",
        ],
      },
      {
        dia: "Dia 5",
        titulo: "Via Dolorosa, Gólgota e Belém",
        resumo:
          "Muro das Lamentações, Esplanada do Templo, Tanque de Betesda, Via Dolorosa, sepulcro vazio e campo dos pastores.",
        descricao:
          "Café da manhã no hotel. Iniciaremos o dia no Muro das Lamentações e na Esplanada do Templo. Trata-se do local mais sagrado do judaísmo, já que é no Monte Moriá que se situa a história bíblica do sacrifício de Isaque. Em seguida entraremos na cidade velha através da Porta das Ovelhas. Visitaremos o Tanque de Betesda e seguiremos pelo Pretório, onde Pilatos condena a Jesus. Caminharemos a pé pela Via Dolorosa até o Jardim de Gólgota, lugar da crucificação e do sepulcro vazio. Tempo para culto e comunhão. Tarde livre na cidade antiga. Visita ao campo dos pastores.",
        locais: [
          "Muro das Lamentações",
          "Esplanada do Templo",
          "Tanque de Betesda",
          "Via Dolorosa",
          "Gólgota",
          "Sepulcro",
          "Belém",
        ],
      },
      {
        dia: "Dia 6",
        titulo: "Adulão, Vale de Elá, Emaús e Siló",
        resumo:
          "Um dia inteiro pelos cenários de Davi, do encontro em Emaús e do chamado de Samuel.",
        descricao:
          "Neste dia percorreremos alguns dos cenários mais marcantes da história bíblica. Visitaremos a região da Caverna de Adulão, onde Davi encontrou refúgio e reuniu homens que mais tarde fariam parte de sua liderança. Seguiremos para o Vale de Elá, cenário do confronto entre Davi e Golias, refletindo sobre fé, coragem e confiança em Deus. Depois, conheceremos a região tradicional de Emaús, ligada ao encontro de Jesus ressuscitado com dois discípulos no caminho. Finalizaremos em Siló, antigo centro espiritual de Israel, onde permaneceu o Tabernáculo e onde Samuel ouviu o chamado de Deus. Será um dia de memória bíblica, aprendizado e profunda conexão com as Escrituras.",
        locais: ["Caverna de Adulão", "Vale de Elá", "Emaús", "Siló"],
      },
      {
        dia: "Dia 7",
        titulo: "Jerusalém — retorno",
        resumo: "Em horário a combinar, transfer para o aeroporto e fim dos nossos serviços.",
        descricao:
          "Em horário a combinar, transfer para o aeroporto e fim de nossos serviços.",
        locais: ["Jerusalém"],
      },
    ],
    roteiroNota:
      "Programação de 9 dias no total, incluindo os voos de ida e de volta. A ordem das visitas em solo pode sofrer pequenos ajustes por conta da operação local e de datas religiosas.",
    inclui: [
      "Passagem aérea ida e volta São Paulo × Tel Aviv, classe econômica, com 1 mala de 23 kg",
      "Hospedagem com café da manhã e jantar em Belém e na Galileia",
      "Receptivo e assistência na chegada e na partida",
      "Entrada em todos os locais de passeio conforme o itinerário",
      "Ônibus de luxo com Wi-Fi e ar-condicionado",
      "Guias locais falando português",
    ],
    naoInclui: [
      "Gastos de natureza pessoal, extras nos hotéis e documentos",
      "Passeios opcionais e qualquer outro serviço não citado como incluído no roteiro",
      "Refeições não mencionadas e bebidas nas refeições",
      "Seguro viagem",
      "Gorjetas para guias e motorista — US$ 12 por pessoa, por dia",
      "Ajuda para carregar a mala",
      "Tudo que não esteja mencionado",
    ],
    preco: "US$ 3.590",
    precoDetalhe: "por pessoa, em apartamento duplo",
    precoNota: "Valor sujeito à cotação do dólar turismo.",
    // Texto idêntico ao do card de venda (conferido em 02/08).
    cambioNota:
      "Este pacote é comercializado em dólar e, para facilitar o parcelamento em reais, utilizamos um valor médio como referência. Com isso, ao final dos pagamentos dos boletos, haverá o cálculo sobre a variação cambial do pacote, podendo gerar um valor adicional a pagar ou a receber, dependendo do valor do câmbio do dia da apuração.",
    condicoes: [
      {
        nome: "Opção 01 — Parcelas menores",
        destaque: "Mais 14 parcelas mensais",
        entrada: "Entrada de R$ 850,00",
        itens: [
          "14 parcelas mensais no valor de R$ 850,00",
          "Saldo estimado: R$ 6.384,70 + correção da variação cambial",
          "Saldo final para pagamento à vista ou em até 12× nos cartões Visa ou Mastercard",
        ],
      },
      {
        nome: "Opção 02 — Integral no boleto",
        destaque: "Mais 14 boletos mensais",
        entrada: "Entrada de 10%",
        itens: [
          "Entrada correspondente a 10% do valor de referência, por pessoa",
          "Saldo em 14 boletos mensais",
          "Saldo final: apenas a variação cambial do pacote, se existir",
        ],
      },
    ],
    condicoesNota: "Consulte demais formas e condições de pagamento com a nossa equipe.",
    faq: [
      {
        question: "Quantos dias dura a caravana e de onde é o embarque?",
        answer:
          "São 9 dias no total, incluindo os voos, com embarque no aeroporto de Guarulhos (GRU), em São Paulo. A saída está prevista para a primeira quinzena de novembro de 2027 — a data exata é confirmada na abertura oficial do grupo.",
      },
      {
        question: "A passagem aérea está incluída no valor?",
        answer:
          "Sim. O pacote inclui a passagem aérea de ida e volta São Paulo × Tel Aviv em classe econômica, com uma mala de 23 kg despachada.",
      },
      {
        question: "Por que o valor é em dólar? Como funciona o parcelamento em reais?",
        answer:
          "O pacote é comercializado em dólar. Para facilitar o parcelamento em reais, usamos um valor médio como referência. Ao final dos pagamentos, é feito o cálculo da variação cambial do pacote, o que pode gerar um valor adicional a pagar ou a receber, dependendo do câmbio no dia da apuração.",
      },
      {
        question: "Quais são as formas de pagamento?",
        answer:
          "Há duas condições principais: entrada de R$ 850,00 mais 14 parcelas mensais no valor de R$ 850,00, com o saldo final para pagamento à vista ou em até 12× nos cartões Visa ou Mastercard; ou entrada de 10% do valor de referência com o saldo em 14 boletos mensais. Outras formas podem ser consultadas com a nossa equipe.",
      },
      {
        question: "As refeições estão incluídas?",
        answer:
          "A hospedagem inclui café da manhã e jantar em Belém e na Galileia. As demais refeições e as bebidas nas refeições não estão incluídas.",
      },
      {
        question: "Preciso pagar gorjetas?",
        answer:
          "As gorjetas para guias e motorista não estão incluídas no pacote e correspondem a US$ 12 por pessoa, por dia.",
      },
      {
        question: "O seguro viagem está incluído?",
        answer:
          "Não. O seguro viagem não faz parte do pacote e deve ser contratado à parte — nossa equipe orienta você sobre isso.",
      },
      {
        question: "Como faço para garantir a minha vaga?",
        answer:
          "Preencha o formulário desta página com os seus dados. A nossa equipe recebe o seu pedido, entra em contato para confirmar as informações e conduz a reserva e a emissão dos boletos com você.",
      },
    ],
    // WhatsApp da Bella, a atendente virtual da Carmel dedicada a este grupo.
    whatsapp: "5551997748687",
    formulario: {
      titulo: "Garanta a sua vaga",
      descricao:
        "Preencha os seus dados abaixo. A equipe da Carmel Tour entra em contato para confirmar as informações, tirar as suas dúvidas e conduzir a reserva com você.",
      permitirDocumento: true,
      documentoAjuda:
        "Opcional — se já tiver os documentos em mãos, anexe agora para adiantar a reserva. JPG, PNG ou PDF de até 5 MB por arquivo.",
    },
  },
];

export function getAllCaravanas(): Caravana[] {
  return caravanas;
}

export function getCaravanaBySlug(slug: string): Caravana | undefined {
  return caravanas.find((c) => c.slug === slug);
}
