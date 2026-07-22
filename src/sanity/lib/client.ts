import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// Só cria o client quando o projeto Sanity está configurado. Enquanto não
// estiver, `client` é null e o site usa o fallback (ver getAllPackages).
// useCdn: true = leituras rápidas via CDN; a revalidação do Next (60s) garante
// que edições apareçam em até ~1 min.
export const client: SanityClient | null = projectId
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;
