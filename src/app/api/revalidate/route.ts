import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

// Webhook do Sanity: ao publicar/editar um roteiro, o Sanity chama esta rota e
// o site republica na hora. Configure um webhook no Sanity apontando para
// /api/revalidate com o header "x-sanity-secret" = SANITY_REVALIDATE_SECRET.
export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-sanity-secret");
  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Não autorizado" }, { status: 401 });
  }

  revalidateTag("pacote", "max");
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
