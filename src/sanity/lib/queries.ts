import { groq } from "next-sanity";

// Projeta um documento "pacote" do Sanity exatamente no formato da interface
// Package (src/data/packages.ts), resolvendo imagens para URL do CDN e
// preenchendo defaults para nunca retornar null onde o site espera array/string.
const packageProjection = groq`{
  "slug": slug.current,
  category,
  title,
  subtitle,
  description,
  "highlights": coalesce(highlights, []),
  duration,
  "destinations": coalesce(destinations, []),
  "itinerary": coalesce(itinerary[]{ dia, descricao }, []),
  "includes": coalesce(includes, []),
  "notIncludes": coalesce(notIncludes, []),
  price,
  departureDate,
  dateLabel,
  leader,
  "heroImage": coalesce(heroImage.asset->url, ""),
  "gallery": coalesce(gallery[].asset->url, []),
  "featured": coalesce(featured, false),
  pdfUrl,
  badge
}`;

export const allPackagesQuery = groq`*[_type == "pacote"] ${packageProjection}`;
