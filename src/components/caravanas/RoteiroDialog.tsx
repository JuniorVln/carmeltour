"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, MapPin, Download } from "lucide-react";
import type { CaravanaDia } from "@/data/caravanas";

interface Props {
  dias: CaravanaDia[];
  titulo: string;
  nota?: string;
  pdfUrl?: string;
  /** Elemento que abre o pop-up. */
  children: React.ReactNode;
}

/**
 * Roteiro completo em pop-up — pedido do cliente: "o cara clica e vê o roteiro
 * completo, abre um pop-up, não precisa ser uma outra página, aí um botãozinho
 * pra ele fechar".
 */
export default function RoteiroDialog({
  dias,
  titulo,
  nota,
  pdfUrl,
  children,
}: Props) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[88svh] w-[min(56rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[28px] bg-cream shadow-2xl focus:outline-none">
          {/* Cabeçalho */}
          <div className="flex shrink-0 items-start justify-between gap-6 bg-navy px-6 py-6 sm:px-10">
            <div>
              <span className="eyebrow text-amber-light">Roteiro completo</span>
              <Dialog.Title className="mt-2 font-heading text-3xl sm:text-4xl font-medium leading-none tracking-[-0.03em] text-white">
                {titulo}
              </Dialog.Title>
              <Dialog.Description className="mt-3 hidden max-w-xl text-xs leading-6 text-white/55 sm:block">
                {nota ??
                  "Dia a dia da caravana, com os locais visitados em cada etapa."}
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Fechar roteiro"
              className="shrink-0 rounded-full border border-white/25 p-2.5 text-white/70 transition-colors hover:border-amber/70 hover:text-amber-light"
            >
              <X size={16} />
            </Dialog.Close>
          </div>

          {/* Corpo rolável — flex-1 + min-h-0 garante que cabeçalho e rodapé
              caibam na tela mesmo quando o título quebra em várias linhas. */}
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-8 sm:px-10">
            <ol className="space-y-7">
              {dias.map((dia) => (
                <li
                  key={dia.dia}
                  className="border-l border-cream-dark pl-6 sm:pl-8"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-dark">
                      {dia.dia}
                    </span>
                    <h3 className="font-heading text-2xl font-medium leading-tight tracking-[-0.02em] text-dark">
                      {dia.titulo}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-dark/62">
                    {dia.descricao}
                  </p>

                  {dia.locais.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {dia.locais.map((local) => (
                        <li
                          key={local}
                          className="flex items-center gap-1.5 rounded-full border border-cream-dark bg-white px-3 py-1.5 text-[11px] text-dark/55"
                        >
                          <MapPin size={11} className="text-amber" />
                          {local}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Rodapé */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-cream-dark bg-white px-6 py-5 sm:px-10">
            {pdfUrl ? (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-amber hover:text-amber-dark"
              >
                <Download size={13} />
                Baixar roteiro em PDF
              </a>
            ) : (
              <span />
            )}
            <Dialog.Close className="lux-button lux-button--sm border-2 border-navy text-navy hover:bg-navy hover:text-white">
              Fechar
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
