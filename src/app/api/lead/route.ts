import { NextRequest, NextResponse } from "next/server";

/**
 * Recebe as inscrições das landing pages de caravana e entrega no e-mail de
 * atendimento da Carmel, já formatado e com o documento anexado quando houver.
 *
 * Envio via API do Resend (https://resend.com) — só HTTP, sem dependência nova.
 * Configure no .env.local / na Vercel:
 *   RESEND_API_KEY   chave da conta Resend
 *   LEAD_TO_EMAIL    destino das inscrições (default: CONTACT_EMAIL)
 *   LEAD_FROM_EMAIL  remetente verificado no Resend (ex.: site@carmeltour.com)
 *
 * Sem RESEND_API_KEY a rota responde 503 e o formulário oferece o WhatsApp —
 * o lead nunca some silenciosamente.
 */

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB por arquivo
/** Teto do e-mail inteiro. O Resend recusa acima de ~40 MB; ficamos bem abaixo. */
const MAX_TOTAL_BYTES = 18 * 1024 * 1024;
const TIPOS_ACEITOS = ["image/jpeg", "image/png", "application/pdf"];

/** Campos de anexo aceitos, na ordem em que aparecem no formulário. */
const DOCUMENTOS = [
  { campo: "docIdentidade", rotulo: "Identidade ou CNH" },
  { campo: "docCpf", rotulo: "CPF" },
  { campo: "docResidencia", rotulo: "Comprovante de residência" },
  { campo: "docPassaporte", rotulo: "Passaporte" },
] as const;

const rotulosPagamento: Record<string, string> = {
  "opcao-01": "Opção 01 — entrada de R$ 850 + 14 boletos de R$ 850",
  "opcao-02": "Opção 02 — entrada de R$ 1.913,47 + 14 boletos",
  "a-vista": "À vista",
  conversar: "Quer conversar sobre as condições",
};

const rotulosAcomodacao: Record<string, string> = {
  duplo: "Apartamento duplo",
  individual: "Individual (sob consulta)",
  indefinido: "Ainda não decidiu",
};

const rotulosPessoas: Record<string, string> = {
  "1": "Somente a pessoa",
  "2": "2 pessoas",
  "3": "3 pessoas",
  "4": "4 pessoas",
  "5": "5 pessoas",
  "5+": "Mais de 5 pessoas",
};

function texto(valor: FormDataEntryValue | null): string {
  return typeof valor === "string" ? valor.trim() : "";
}

function escapar(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function linha(rotulo: string, valor: string): string {
  return `
    <tr>
      <td style="padding:10px 16px;border-bottom:1px solid #E8E0D4;color:#1E1A16;opacity:0.55;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;white-space:nowrap;vertical-align:top;">${escapar(
        rotulo
      )}</td>
      <td style="padding:10px 16px;border-bottom:1px solid #E8E0D4;color:#1E1A16;font-size:14px;">${escapar(
        valor
      )}</td>
    </tr>`;
}

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Não foi possível ler os dados enviados." },
      { status: 400 }
    );
  }

  const nome = texto(form.get("nome"));
  const email = texto(form.get("email"));
  const whatsapp = texto(form.get("whatsapp"));
  const cidade = texto(form.get("cidade"));
  const igreja = texto(form.get("igreja"));
  const pessoas = texto(form.get("pessoas"));
  const acomodacao = texto(form.get("acomodacao"));
  const pagamento = texto(form.get("pagamento"));
  const mensagem = texto(form.get("mensagem"));
  const consentimento = form.get("consentimento");
  const caravanaTitulo = texto(form.get("caravanaTitulo")) || "Caravana";
  const caravanaSlug = texto(form.get("caravanaSlug"));

  if (!nome || !email || !whatsapp || !cidade) {
    return NextResponse.json(
      { error: "Preencha nome, e-mail, WhatsApp e cidade." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
  }

  if (!consentimento) {
    return NextResponse.json(
      { error: "É necessário autorizar o contato da nossa equipe." },
      { status: 400 }
    );
  }

  // Documentos (todos opcionais). Cada anexo é renomeado com o tipo e o nome
  // da pessoa, para chegar identificado na caixa do atendimento.
  const anexos: { filename: string; content: string }[] = [];
  const enviados: string[] = [];
  let totalBytes = 0;

  for (const doc of DOCUMENTOS) {
    const arquivo = form.get(doc.campo);
    if (!(arquivo instanceof File) || arquivo.size === 0) continue;

    if (arquivo.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: `"${doc.rotulo}" passa de 5 MB. Envie um arquivo menor.` },
        { status: 400 }
      );
    }
    if (!TIPOS_ACEITOS.includes(arquivo.type)) {
      return NextResponse.json(
        { error: `"${doc.rotulo}": anexe uma imagem JPG/PNG ou um PDF.` },
        { status: 400 }
      );
    }

    totalBytes += arquivo.size;
    if (totalBytes > MAX_TOTAL_BYTES) {
      return NextResponse.json(
        { error: "Os documentos somados passam do limite de envio." },
        { status: 400 }
      );
    }

    const extensao = arquivo.name.includes(".")
      ? arquivo.name.slice(arquivo.name.lastIndexOf("."))
      : "";
    const buffer = Buffer.from(await arquivo.arrayBuffer());
    anexos.push({
      filename: `${doc.rotulo} - ${nome}${extensao}`,
      content: buffer.toString("base64"),
    });
    enviados.push(doc.rotulo);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const destino = process.env.LEAD_TO_EMAIL || process.env.CONTACT_EMAIL;
  const remetente = process.env.LEAD_FROM_EMAIL;

  if (!apiKey || !destino || !remetente) {
    console.error(
      "[/api/lead] Envio não configurado — faltam RESEND_API_KEY, LEAD_TO_EMAIL/CONTACT_EMAIL ou LEAD_FROM_EMAIL.",
      { caravanaSlug, nome, email, whatsapp, cidade }
    );
    return NextResponse.json(
      { error: "Envio indisponível no momento." },
      { status: 503 }
    );
  }

  const html = `
  <div style="background:#F6F2EA;padding:32px;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E8E0D4;border-radius:16px;overflow:hidden;">
      <div style="background:#142F3D;padding:24px 28px;">
        <div style="color:#D2AD68;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;font-weight:bold;">Nova inscrição pelo site</div>
        <div style="color:#FFFFFF;font-size:24px;margin-top:8px;">${escapar(
          caravanaTitulo
        )}</div>
      </div>
      <table style="width:100%;border-collapse:collapse;">
        ${linha("Nome", nome)}
        ${linha("E-mail", email)}
        ${linha("WhatsApp", whatsapp)}
        ${linha("Cidade / UF", cidade)}
        ${igreja ? linha("Igreja / ministério", igreja) : ""}
        ${linha("Pessoas", rotulosPessoas[pessoas] ?? (pessoas || "—"))}
        ${linha("Acomodação", rotulosAcomodacao[acomodacao] ?? (acomodacao || "—"))}
        ${linha("Pagamento", rotulosPagamento[pagamento] ?? (pagamento || "—"))}
        ${mensagem ? linha("Mensagem", mensagem) : ""}
        ${linha(
          "Documentos anexados",
          enviados.length > 0 ? enviados.join(", ") : "Nenhum"
        )}
        ${caravanaSlug ? linha("Página", `/caravanas/${caravanaSlug}`) : ""}
      </table>
      <div style="padding:18px 28px;background:#F6F2EA;color:#1E1A16;opacity:0.5;font-size:12px;">
        A pessoa autorizou o contato da equipe da Carmel Tour.
      </div>
    </div>
  </div>`;

  try {
    const resposta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: remetente,
        to: destino.split(",").map((e) => e.trim()),
        reply_to: email,
        subject: `Nova inscrição — ${caravanaTitulo} — ${nome}`,
        html,
        ...(anexos.length > 0 ? { attachments: anexos } : {}),
      }),
    });

    if (!resposta.ok) {
      const detalhe = await resposta.text();
      console.error("[/api/lead] Resend recusou o envio:", resposta.status, detalhe);
      return NextResponse.json(
        { error: "Não foi possível enviar agora." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("[/api/lead] Falha de rede ao enviar:", err);
    return NextResponse.json(
      { error: "Não foi possível enviar agora." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
