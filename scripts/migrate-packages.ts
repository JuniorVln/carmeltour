/**
 * Migração inicial: envia os roteiros do fallback (src/data/packages.ts) para o
 * Sanity, incluindo o upload das imagens de capa locais.
 *
 * Como rodar (depois de `sanity login` e do projeto criado):
 *   npx sanity exec scripts/migrate-packages.ts --with-user-token
 *
 * É idempotente: usa _id derivado do slug (createOrReplace), então pode rodar
 * de novo sem duplicar.
 */
import { getCliClient } from "sanity/cli";
import { createReadStream } from "node:fs";
import path from "node:path";
import { fallbackPackages } from "../src/data/packages";

const client = getCliClient();

async function uploadHero(localPath: string) {
  const filePath = path.join(process.cwd(), "public", localPath);
  const asset = await client.assets.upload(
    "image",
    createReadStream(filePath),
    { filename: path.basename(filePath) }
  );
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function run() {
  for (const pkg of fallbackPackages) {
    let heroImage;
    if (pkg.heroImage && pkg.heroImage.startsWith("/")) {
      try {
        heroImage = await uploadHero(pkg.heroImage);
      } catch (e) {
        console.warn(`  ⚠ imagem não enviada para ${pkg.slug}:`, (e as Error).message);
      }
    }

    const doc = {
      _id: `pacote-${pkg.slug}`,
      _type: "pacote",
      title: pkg.title,
      slug: { _type: "slug", current: pkg.slug },
      category: pkg.category,
      subtitle: pkg.subtitle,
      description: pkg.description,
      price: pkg.price,
      featured: pkg.featured,
      badge: pkg.badge,
      duration: pkg.duration,
      destinations: pkg.destinations,
      departureDate: pkg.departureDate || undefined,
      dateLabel: pkg.dateLabel,
      leader: pkg.leader,
      highlights: pkg.highlights,
      itinerary: pkg.itinerary.map((d, i) => ({
        _key: `dia${i}`,
        dia: d.dia,
        descricao: d.descricao,
      })),
      includes: pkg.includes,
      notIncludes: pkg.notIncludes,
      pdfUrl: pkg.pdfUrl,
      ...(heroImage ? { heroImage } : {}),
    };

    await client.createOrReplace(doc);
    console.log(`  ✓ ${pkg.slug}`);
  }
  console.log(`\nMigração concluída: ${fallbackPackages.length} roteiros.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
