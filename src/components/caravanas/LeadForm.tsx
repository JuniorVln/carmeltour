"use client";

import { useRef, useState } from "react";
import {
  Send,
  Paperclip,
  Check,
  CheckCircle2,
  AlertTriangle,
  Phone,
} from "lucide-react";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB por arquivo

/** Documentos que a Carmel pede para conduzir a reserva. Todos opcionais. */
const DOCUMENTOS = [
  { campo: "docIdentidade", rotulo: "Documento de identidade ou CNH" },
  { campo: "docCpf", rotulo: "CPF" },
  { campo: "docResidencia", rotulo: "Comprovante de residência" },
  { campo: "docPassaporte", rotulo: "Passaporte" },
] as const;

interface Props {
  caravanaSlug: string;
  caravanaTitulo: string;
  titulo: string;
  descricao: string;
  permitirDocumento: boolean;
  documentoAjuda: string;
  whatsapp: string;
}

type Estado = "idle" | "enviando" | "ok" | "erro";

const labelClass =
  "block text-[9px] font-bold uppercase tracking-[0.16em] text-white/45 mb-2";
const inputClass =
  "w-full rounded-full border border-white/20 bg-transparent px-5 py-3.5 text-sm text-white placeholder-white/30 transition-colors focus:border-amber/70 focus:outline-none";
const selectClass = `${inputClass} appearance-none`;
const optionClass = "bg-white text-dark";

export default function LeadForm({
  caravanaSlug,
  caravanaTitulo,
  titulo,
  descricao,
  permitirDocumento,
  documentoAjuda,
  whatsapp,
}: Props) {
  const [estado, setEstado] = useState<Estado>("idle");
  const [erro, setErro] = useState<string | null>(null);
  const [arquivos, setArquivos] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const whatsappFallback = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Olá! Tenho interesse na ${caravanaTitulo} e gostaria de garantir a minha vaga.`
  )}`;

  function handleFile(campo: string) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      const limpar = () =>
        setArquivos((a) => {
          const { [campo]: _, ...resto } = a;
          return resto;
        });

      if (!file) {
        limpar();
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setErro("Cada documento precisa ter no máximo 5 MB.");
        e.target.value = "";
        limpar();
        return;
      }
      setErro(null);
      setArquivos((a) => ({ ...a, [campo]: file.name }));
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;

    setEstado("enviando");
    setErro(null);

    const dados = new FormData(e.currentTarget);
    dados.set("caravanaSlug", caravanaSlug);
    dados.set("caravanaTitulo", caravanaTitulo);

    try {
      const resposta = await fetch("/api/lead", {
        method: "POST",
        body: dados,
      });

      if (!resposta.ok) {
        const corpo = await resposta.json().catch(() => ({}));
        throw new Error(corpo?.error ?? "Falha no envio.");
      }

      setEstado("ok");
      formRef.current?.reset();
      setArquivos({});
    } catch (err) {
      console.error("Falha ao enviar o formulário da caravana:", err);
      setEstado("erro");
      setErro(
        "Não conseguimos enviar o seu pedido agora. Fale com a nossa equipe pelo WhatsApp que garantimos a sua vaga por lá."
      );
    }
  }

  if (estado === "ok") {
    return (
      <div className="flex min-h-[26rem] flex-col items-center justify-center bg-navy px-8 py-16 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber/15">
          <CheckCircle2 size={26} className="text-amber" />
        </div>
        <h3 className="font-heading text-4xl font-medium tracking-[-0.03em] text-white">
          Pedido recebido!
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-7 text-white/55">
          A nossa equipe já recebeu os seus dados e entra em contato para
          confirmar as informações e conduzir a sua reserva.
        </p>
        <a
          href={whatsappFallback}
          target="_blank"
          rel="noopener noreferrer"
          className="lux-button lux-button--sm mt-8 border-2 border-white/25 text-white hover:border-amber hover:text-amber-light"
        >
          <Phone size={13} />
          Falar agora no WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="bg-navy p-7 sm:p-10 lg:p-12">
      <span className="eyebrow text-amber-light">Inscrição</span>
      <h3 className="mt-4 font-heading text-4xl font-medium leading-none tracking-[-0.03em] text-white">
        {titulo}
      </h3>
      <p className="mt-5 mb-8 text-sm leading-7 text-white/55">{descricao}</p>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="lead-nome" className={labelClass}>
            Nome completo
          </label>
          <input
            id="lead-nome"
            name="nome"
            type="text"
            required
            autoComplete="name"
            placeholder="Como está no seu documento"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-email" className={labelClass}>
              E-mail
            </label>
            <input
              id="lead-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="seu@email.com"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="lead-whatsapp" className={labelClass}>
              WhatsApp
            </label>
            <input
              id="lead-whatsapp"
              name="whatsapp"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+55 (11) 99999-9999"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-cidade" className={labelClass}>
              Cidade / Estado
            </label>
            <input
              id="lead-cidade"
              name="cidade"
              type="text"
              required
              placeholder="Curitiba / PR"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="lead-igreja" className={labelClass}>
              Igreja ou ministério
            </label>
            <input
              id="lead-igreja"
              name="igreja"
              type="text"
              placeholder="Opcional"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lead-pessoas" className={labelClass}>
              Quantas pessoas
            </label>
            <select
              id="lead-pessoas"
              name="pessoas"
              defaultValue="1"
              className={selectClass}
            >
              <option value="1" className={optionClass}>
                Somente eu
              </option>
              <option value="2" className={optionClass}>
                2 pessoas
              </option>
              <option value="3" className={optionClass}>
                3 pessoas
              </option>
              <option value="4" className={optionClass}>
                4 pessoas
              </option>
              <option value="5" className={optionClass}>
                5 pessoas
              </option>
              <option value="5+" className={optionClass}>
                Mais de 5 pessoas
              </option>
            </select>
          </div>
          <div>
            <label htmlFor="lead-acomodacao" className={labelClass}>
              Acomodação
            </label>
            <select
              id="lead-acomodacao"
              name="acomodacao"
              defaultValue="duplo"
              className={selectClass}
            >
              <option value="duplo" className={optionClass}>
                Apartamento duplo
              </option>
              <option value="individual" className={optionClass}>
                Individual (sob consulta)
              </option>
              <option value="indefinido" className={optionClass}>
                Ainda não sei
              </option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="lead-pagamento" className={labelClass}>
            Forma de pagamento de preferência
          </label>
          <select
            id="lead-pagamento"
            name="pagamento"
            defaultValue="conversar"
            className={selectClass}
          >
            <option value="opcao-01" className={optionClass}>
              Opção 01 — entrada de R$ 850 + 14 boletos de R$ 850
            </option>
            <option value="opcao-02" className={optionClass}>
              Opção 02 — entrada de R$ 1.913,47 + 14 boletos
            </option>
            <option value="a-vista" className={optionClass}>
              À vista
            </option>
            <option value="conversar" className={optionClass}>
              Quero conversar sobre as condições
            </option>
          </select>
        </div>

        {permitirDocumento && (
          <div>
            <span className={labelClass}>Documentos</span>
            <div className="space-y-2.5">
              {DOCUMENTOS.map((doc) => (
                <div key={doc.campo}>
                  <label
                    htmlFor={`lead-${doc.campo}`}
                    className={`flex cursor-pointer items-center gap-3 rounded-[22px] border border-dashed px-5 py-3.5 transition-colors ${
                      arquivos[doc.campo]
                        ? "border-amber/70 bg-amber/8"
                        : "border-white/25 hover:border-amber/70"
                    }`}
                  >
                    {arquivos[doc.campo] ? (
                      <Check size={15} className="shrink-0 text-amber" />
                    ) : (
                      <Paperclip size={15} className="shrink-0 text-amber" />
                    )}
                    <span className="min-w-0 flex-1 truncate text-sm text-white/60">
                      {arquivos[doc.campo] ?? doc.rotulo}
                    </span>
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.1em] text-white/30">
                      {arquivos[doc.campo] ? "Trocar" : "Anexar"}
                    </span>
                  </label>
                  <input
                    id={`lead-${doc.campo}`}
                    name={doc.campo}
                    type="file"
                    accept="image/jpeg,image/png,application/pdf"
                    onChange={handleFile(doc.campo)}
                    className="sr-only"
                  />
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] leading-5 text-white/35">
              {documentoAjuda}
            </p>
          </div>
        )}

        <div>
          <label htmlFor="lead-mensagem" className={labelClass}>
            Mensagem
          </label>
          <textarea
            id="lead-mensagem"
            name="mensagem"
            rows={3}
            placeholder="Alguma dúvida ou observação para a nossa equipe?"
            className="w-full resize-none border border-white/20 bg-transparent px-5 py-4 text-sm text-white placeholder-white/30 transition-colors focus:border-amber/70 focus:outline-none"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 pt-1">
          <input
            type="checkbox"
            name="consentimento"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#B88A3B]"
          />
          <span className="text-[11px] leading-5 text-white/45">
            Autorizo a Carmel Tour a usar os meus dados para entrar em contato e
            conduzir a minha reserva nesta caravana.
          </span>
        </label>

        {erro && (
          <div className="flex items-start gap-3 rounded-[22px] border border-amber/40 bg-amber/10 px-5 py-4">
            <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-light" />
            <div className="text-[12px] leading-5 text-white/70">
              {erro}
              {estado === "erro" && (
                <>
                  {" "}
                  <a
                    href={whatsappFallback}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-amber-light underline"
                  >
                    Abrir o WhatsApp
                  </a>
                </>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={estado === "enviando"}
          className="lux-button w-full bg-amber text-white hover:bg-amber-dark disabled:opacity-50"
        >
          <Send size={14} />
          <span className="ml-2">
            {estado === "enviando" ? "Enviando..." : "Quero garantir minha vaga"}
          </span>
        </button>
      </form>
    </div>
  );
}
