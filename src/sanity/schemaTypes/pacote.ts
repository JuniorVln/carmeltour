import { defineField, defineType } from "sanity";

// Documento "Roteiro" (pacote). Os campos e grupos foram escritos para uma
// pessoa leiga da Carmel cadastrar sozinha: rótulos claros em português,
// descrições de ajuda e agrupamento lógico em abas.
export const pacote = defineType({
  name: "pacote",
  title: "Roteiro",
  type: "document",
  groups: [
    { name: "principal", title: "Principal", default: true },
    { name: "datas", title: "Datas & Liderança" },
    { name: "conteudo", title: "Conteúdo" },
    { name: "midia", title: "Imagens & PDF" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Nome do roteiro",
      type: "string",
      description: "Ex.: Caravana Israel",
      group: "principal",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Link (URL)",
      type: "slug",
      description:
        "Gerado automaticamente a partir do nome. É o endereço da página do roteiro.",
      options: { source: "title", maxLength: 96 },
      group: "principal",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Categoria",
      type: "string",
      group: "principal",
      options: {
        list: [
          { title: "Viagens Bíblicas", value: "viagens-biblicas" },
          { title: "7 Igrejas & Experiências", value: "7-igrejas" },
          { title: "Carmel Educação", value: "educacao" },
          { title: "Carmel Casais", value: "casais" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtítulo",
      type: "string",
      description: "Uma frase curta de chamada. Ex.: Uma jornada de fé pela Terra Santa.",
      group: "principal",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      title: "Descrição",
      type: "text",
      rows: 4,
      description: "Parágrafo que aparece na página do roteiro e no card.",
      group: "principal",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "price",
      title: "Preço",
      type: "string",
      description: 'Como deve aparecer no site. Ex.: "U$ 3.399,00" ou "Consulte".',
      group: "principal",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "featured",
      title: "Destacar na página inicial",
      type: "boolean",
      description: "Ligue para o roteiro aparecer na home entre os destaques.",
      initialValue: false,
      group: "principal",
    }),
    defineField({
      name: "badge",
      title: "Selo",
      type: "string",
      description: 'Etiqueta opcional no card. Ex.: "Mais Vendido", "7 Igrejas".',
      group: "principal",
    }),

    // ---- Datas & Liderança ----
    defineField({
      name: "duration",
      title: "Duração",
      type: "string",
      description: 'Ex.: "9 dias".',
      group: "datas",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "destinations",
      title: "Destinos",
      type: "array",
      of: [{ type: "string" }],
      description: "Países/lugares. Ex.: Israel, Roma.",
      options: { layout: "tags" },
      group: "datas",
    }),
    defineField({
      name: "departureDate",
      title: "Data de saída",
      type: "date",
      description:
        "Deixe em branco se as saídas são sob consulta. Se preenchida, o card usa essa data para ordenar e some quando ela passar.",
      options: { dateFormat: "DD/MM/YYYY" },
      group: "datas",
    }),
    defineField({
      name: "dateLabel",
      title: "Rótulo da data",
      type: "string",
      description: 'Como a saída aparece no site. Ex.: "Maio de 2026".',
      group: "datas",
    }),
    defineField({
      name: "leader",
      title: "Liderança",
      type: "string",
      description: "Opcional. Ex.: Pastor Lécio Dornas.",
      group: "datas",
    }),

    // ---- Conteúdo ----
    defineField({
      name: "highlights",
      title: "Destaques do roteiro",
      type: "array",
      of: [{ type: "string" }],
      description: "Pontos altos da viagem, um por item.",
      group: "conteudo",
    }),
    defineField({
      name: "itinerary",
      title: "Roteiro dia a dia",
      type: "array",
      group: "conteudo",
      of: [
        {
          type: "object",
          fields: [
            { name: "dia", title: "Dia", type: "string" },
            { name: "descricao", title: "Descrição", type: "text", rows: 2 },
          ],
          preview: {
            select: { title: "dia", subtitle: "descricao" },
          },
        },
      ],
    }),
    defineField({
      name: "includes",
      title: "O que está incluído",
      type: "array",
      of: [{ type: "string" }],
      group: "conteudo",
    }),
    defineField({
      name: "notIncludes",
      title: "O que não está incluído",
      type: "array",
      of: [{ type: "string" }],
      group: "conteudo",
    }),

    // ---- Imagens & PDF ----
    defineField({
      name: "heroImage",
      title: "Imagem de capa",
      type: "image",
      options: { hotspot: true },
      description: "Foto principal do card e do topo da página.",
      group: "midia",
    }),
    defineField({
      name: "gallery",
      title: "Galeria",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      description: "Fotos adicionais (opcional).",
      group: "midia",
    }),
    defineField({
      name: "pdfUrl",
      title: "Link do PDF do roteiro",
      type: "url",
      description: "Endereço do PDF para download (opcional).",
      group: "midia",
    }),
  ],
  orderings: [
    {
      title: "Data de saída (mais próxima)",
      name: "departureAsc",
      by: [{ field: "departureDate", direction: "asc" }],
    },
    {
      title: "Nome (A–Z)",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "heroImage",
    },
    prepare({ title, subtitle, media }) {
      const labels: Record<string, string> = {
        "viagens-biblicas": "Viagens Bíblicas",
        "7-igrejas": "7 Igrejas & Experiências",
        educacao: "Carmel Educação",
        casais: "Carmel Casais",
      };
      return {
        title,
        subtitle: subtitle ? labels[subtitle] ?? subtitle : undefined,
        media,
      };
    },
  },
});
