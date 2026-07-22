import type { StructureResolver } from "sanity/structure";

// Organiza o painel: "Roteiros" no topo, com atalhos por categoria — assim a
// equipe da Carmel encontra as viagens do jeito que pensa nelas.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Carmel Tour")
    .items([
      S.listItem()
        .title("Todos os roteiros")
        .child(S.documentTypeList("pacote").title("Todos os roteiros")),
      S.divider(),
      ...[
        { title: "Viagens Bíblicas", value: "viagens-biblicas" },
        { title: "7 Igrejas & Experiências", value: "7-igrejas" },
        { title: "Carmel Educação", value: "educacao" },
        { title: "Carmel Casais", value: "casais" },
      ].map(({ title, value }) =>
        S.listItem()
          .title(title)
          .child(
            S.documentList()
              .title(title)
              .filter('_type == "pacote" && category == $category')
              .params({ category: value })
          )
      ),
    ]);
