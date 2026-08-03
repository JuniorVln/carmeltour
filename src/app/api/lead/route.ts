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

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const TIPOS_ACEITOS = ["image/jpeg", "image/png", "application/pdf"];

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
  "3-5": "3 a 5 pessoas",
  "6+": "6 ou mais pessoas",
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

  // Documento (opcional)
  const documento = form.get("documento");
  let anexo: { filename: string; content: string } | null = null;

  if (documento instanceof File && documento.size > 0) {
    if (documento.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "O documento precisa ter no máximo 5 MB." },
        { status: 400 }
      );
    }
    if (!TIPOS_ACEITOS.includes(documento.type)) {
      return NextResponse.json(
        { error: "Anexe uma imagem JPG/PNG ou um arquivo PDF." },
        { status: 400 }
      );
    }
    const buffer = Buffer.from(await documento.arrayBuffer());
    anexo = {
      filename: documento.name || "documento",
      content: buffer.toString("base64"),
    };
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
        ${linha("Documento anexado", anexo ? anexo.filename : "Não enviou")}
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
        ...(anexo ? { attachments: [anexo] } : {}),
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
