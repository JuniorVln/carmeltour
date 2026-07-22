// Configuração de ambiente do Sanity.
// Enquanto NEXT_PUBLIC_SANITY_PROJECT_ID não estiver definido, o site continua
// servindo os pacotes do arquivo de fallback (src/data/packages.ts) — ou seja,
// nada quebra antes de o projeto Sanity existir.

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-06-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/** true quando o projeto Sanity já foi configurado. */
export const sanityEnabled = Boolean(projectId);
