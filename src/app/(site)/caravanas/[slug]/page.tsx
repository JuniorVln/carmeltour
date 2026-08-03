import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  CalendarDays,
  PlaneTakeoff,
  PlaneLanding,
  CheckCircle,
  XCircle,
  Download,
  Phone,
  Star,
  BookOpen,
  ArrowRight,
  Wallet,
} from "lucide-react";
import { getAllCaravanas, getCaravanaBySlug } from "@/data/caravanas";
import InternalHero from "@/components/layout/InternalHero";
import FaqAccordion from "@/components/sections/FaqAccordion";
import RoteiroDialog from "@/components/caravanas/RoteiroDialog";
import LeadForm from "@/components/caravanas/LeadForm";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllCaravanas().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caravana = getCaravanaBySlug(slug);
  if (!caravana) return { title: "Caravana não encontrada" };

  const titulo = `${caravana.eyebrow} ${caravana.title}${
    caravana.lider ? ` — ${caravana.lider.nome}` : ""
  }`;

  return {
    title: titulo,
    description: caravana.subtitle,
    openGraph: {
      title: titulo,
      description: caravana.subtitle,
      images: caravana.arte ? [caravana.arte.src] : [caravana.heroImage],
      type: "website",
    },
  };
}

export default async function CaravanaLanding({ params }: Props) {
  const { slug } = await params;
  const caravana = getCaravanaBySlug(slug);
  if (!caravana) notFound();

  const tituloCompleto = `${caravana.eyebrow} ${caravana.title}`;
  const whatsappLink = `https://wa.me/${caravana.whatsapp}?text=${encodeURIComponent(
    `Olá! Tenho interesse na ${tituloCompleto}${
      caravana.lider ? ` com o ${caravana.lider.nome}` : ""
    }.`
  )}`;

  return (
    <div>
      <InternalHero
        eyebrow={caravana.eyebrow}
        title={caravana.title}
        description={caravana.subtitle}
        image={caravana.heroImage}
        images={caravana.heroImages}
        imageAlt={`Paisagem da ${tituloCompleto}`}
        position={caravana.heroImagePosition}
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/72">
          {caravana.lider && (
            <span className="rounded-full border border-amber/60 px-3 py-1.5 font-bold uppercase tracking-[0.12em] text-amber-light">
              {caravana.lider.nome}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> {caravana.duracao}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} /> {caravana.saida}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={14} /> {caravana.destinos.join(" · ")}
          </span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#inscricao"
            className="lux-button lux-button--sm bg-amber text-white hover:bg-amber-dark"
          >
            Quero garantir minha vaga
          </a>
          <RoteiroDialog
            dias={caravana.roteiro}
            titulo={tituloCompleto}
            nota={caravana.roteiroNota}
            pdfUrl={caravana.pdfUrl}
          >
            <button
              type="button"
              className="lux-button lux-button--sm border-2 border-white/30 text-white transition-colors hover:border-amber hover:text-amber-light"
            >
              <BookOpen size={13} />
              <span className="ml-2">Ver roteiro completo</span>
            </button>
          </RoteiroDialog>
        </div>
      </InternalHero>

      <div className="bg-cream">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Conteúdo principal */}
            <div className="space-y-20 lg:col-span-2">
              {/* Sobre */}
              <section>
                <span className="eyebrow">Sobre a caravana</span>
                <h2 className="section-title mt-5">
                  Onde a Palavra aconteceu.
                </h2>
                <p className="mt-7 leading-8 text-dark/62">
                  {caravana.description}
                </p>
              </section>

              {/* Datas — "campos bonitos" pedidos pelo cliente */}
              <section>
                <span className="eyebrow">Datas e embarque</span>
                <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-cream-dark bg-cream-dark sm:grid-cols-2">
                  <div className="bg-white p-7">
                    <PlaneTakeoff size={18} className="mb-4 text-amber" />
                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                      Ida
                    </div>
                    <div className="font-heading text-2xl leading-tight tracking-[-0.02em] text-dark">
                      {caravana.saida}
                    </div>
                  </div>
                  <div className="bg-white p-7">
                    <PlaneLanding size={18} className="mb-4 text-amber" />
                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                      Volta
                    </div>
                    <div className="font-heading text-2xl leading-tight tracking-[-0.02em] text-dark">
                      {caravana.duracao} após
                    </div>
                  </div>
                  <div className="bg-white p-7">
                    <Clock size={18} className="mb-4 text-amber" />
                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                      Duração
                    </div>
                    <div className="font-heading text-2xl leading-tight tracking-[-0.02em] text-dark">
                      {caravana.duracao}
                    </div>
                  </div>
                  <div className="bg-white p-7">
                    <MapPin size={18} className="mb-4 text-amber" />
                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                      Embarque
                    </div>
                    <div className="font-heading text-2xl leading-tight tracking-[-0.02em] text-dark">
                      {caravana.embarque}
                    </div>
                    {caravana.embarqueCidade && (
                      <div className="mt-1 text-sm text-dark/55">
                        {caravana.embarqueCidade}
                      </div>
                    )}
                  </div>
                </div>
                {caravana.saidaNota && (
                  <p className="mt-4 text-xs leading-6 text-dark/45">
                    {caravana.saidaNota}
                  </p>
                )}
              </section>

              {/* Vídeo e galeria */}
              {(caravana.video || caravana.galeria.length > 0) && (
                <section>
                  <span className="eyebrow">O lugar</span>
                  <h2 className="section-title mt-5">
                    Veja para onde você vai.
                  </h2>

                  {caravana.video && (
                    <figure className="mt-8">
                      <video
                        className="w-full rounded-[28px] border border-cream-dark object-cover"
                        src={caravana.video.src}
                        poster={caravana.video.poster}
                        controls
                        playsInline
                        preload="none"
                      />
                      <figcaption className="mt-3 text-xs text-dark/45">
                        {caravana.video.legenda}
                      </figcaption>
                    </figure>
                  )}

                  {caravana.galeria.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {caravana.galeria.map((foto) => (
                        <figure key={foto.src} className="group">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-cream-dark">
                            <Image
                              src={foto.src}
                              alt={foto.alt}
                              fill
                              sizes="(min-width: 640px) 45vw, 90vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                          <figcaption className="mt-3 text-xs text-dark/45">
                            {foto.legenda}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Destaques */}
              <section>
                <span className="eyebrow">Destaques</span>
                <h2 className="section-title mt-5">
                  O que você vai viver.
                </h2>
                <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                  {caravana.destaques.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Star
                        size={14}
                        className="mt-1 shrink-0 fill-amber text-amber"
                      />
                      <span className="text-sm leading-6 text-dark/62">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Roteiro dia a dia */}
              <section>
                <span className="eyebrow">Dia a dia</span>
                <h2 className="section-title mt-5">O roteiro.</h2>

                <ol className="mt-9 space-y-px overflow-hidden rounded-[28px] border border-cream-dark bg-cream-dark">
                  {caravana.roteiro.map((dia) => (
                    <li
                      key={dia.dia}
                      className="bg-white p-7 transition-colors hover:bg-white/60"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                        <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.17em] text-amber-dark sm:w-16">
                          {dia.dia}
                        </span>
                        <div>
                          <h3 className="font-heading text-2xl leading-tight tracking-[-0.02em] text-dark">
                            {dia.titulo}
                          </h3>
                          <p className="mt-2 text-sm leading-7 text-dark/58">
                            {dia.resumo}
                          </p>
                          {dia.locais.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {dia.locais.map((local) => (
                                <li
                                  key={local}
                                  className="flex items-center gap-1.5 rounded-full border border-cream-dark px-3 py-1.5 text-[11px] text-dark/50"
                                >
                                  <MapPin size={11} className="text-amber" />
                                  {local}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <RoteiroDialog
                    dias={caravana.roteiro}
                    titulo={tituloCompleto}
                    nota={caravana.roteiroNota}
                    pdfUrl={caravana.pdfUrl}
                  >
                    <button
                      type="button"
                      className="lux-button bg-navy text-white hover:bg-navy-light"
                    >
                      <BookOpen size={14} />
                      <span className="ml-2">Ver roteiro completo</span>
                    </button>
                  </RoteiroDialog>

                  {caravana.pdfUrl && (
                    <a
                      href={caravana.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-amber hover:text-amber-dark"
                    >
                      <Download size={13} />
                      Baixar em PDF
                    </a>
                  )}
                </div>

                {caravana.roteiroNota && (
                  <p className="mt-5 text-xs leading-6 text-dark/45">
                    {caravana.roteiroNota}
                  </p>
                )}
              </section>

              {/* Inclui / não inclui */}
              <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-[28px] border border-cream-dark bg-white p-8">
                  <h3 className="mb-6 flex items-center gap-2.5 font-heading text-2xl tracking-[-0.02em] text-dark">
                    <CheckCircle size={18} className="text-amber" />
                    Está incluído
                  </h3>
                  <ul className="space-y-3">
                    {caravana.inclui.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-dark/62"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[28px] border border-cream-dark bg-white p-8">
                  <h3 className="mb-6 flex items-center gap-2.5 font-heading text-2xl tracking-[-0.02em] text-dark">
                    <XCircle size={18} className="text-dark/30" />
                    Não está incluído
                  </h3>
                  <ul className="space-y-3">
                    {caravana.naoInclui.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-dark/52"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dark/20" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Investimento */}
              <section>
                <span className="eyebrow">Investimento</span>
                <h2 className="section-title mt-5">Condições de pagamento.</h2>

                <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {caravana.condicoes.map((condicao) => (
                    <div
                      key={condicao.nome}
                      className="flex flex-col rounded-[28px] border border-cream-dark bg-white p-8"
                    >
                      <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                        {condicao.nome}
                      </div>
                      <div className="font-heading text-3xl leading-tight tracking-[-0.03em] text-dark">
                        {condicao.entrada}
                      </div>
                      <div className="mt-2 text-sm text-amber-dark">
                        {condicao.destaque}
                      </div>
                      <ul className="mt-6 space-y-3 border-t border-cream-dark pt-6">
                        {condicao.itens.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-6 text-dark/58"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {caravana.condicoesNota && (
                  <p className="mt-6 text-sm text-dark/55">
                    {caravana.condicoesNota}
                  </p>
                )}

                {caravana.cambioNota && (
                  <div className="mt-6 flex items-start gap-4 rounded-[28px] border border-amber/30 bg-amber/8 p-7">
                    <Wallet size={18} className="mt-0.5 shrink-0 text-amber" />
                    <div>
                      <div className="mb-2 text-[9px] font-bold uppercase tracking-[0.17em] text-amber-dark">
                        Informação sobre o câmbio
                      </div>
                      <p className="text-sm leading-7 text-dark/62">
                        {caravana.cambioNota}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Cartão lateral */}
            <aside>
              <div className="sticky top-28 space-y-5">
                <div className="rounded-[28px] border border-cream-dark bg-white p-7 shadow-sm">
                  <div className="mb-5 border-b border-cream-dark pb-5">
                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                      Saída
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-dark">
                      <CalendarDays size={15} className="text-amber" />
                      {caravana.saida}
                    </div>
                    {caravana.lider && (
                      <div className="mt-2 text-xs text-dark/50">
                        {caravana.lider.cargo}: {caravana.lider.nome}
                      </div>
                    )}
                  </div>

                  <div className="mb-6">
                    <div className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                      Valor
                    </div>
                    <div className="font-heading text-4xl leading-none tracking-[-0.03em] text-amber">
                      {caravana.preco}
                    </div>
                    <p className="mt-2 text-xs text-dark/55">
                      {caravana.precoDetalhe}
                    </p>
                    {caravana.precoNota && (
                      <p className="mt-1 text-xs text-dark/40">
                        {caravana.precoNota}
                      </p>
                    )}
                  </div>

                  <a
                    href="#inscricao"
                    className="lux-button mb-3 w-full bg-amber text-white hover:bg-amber-dark"
                  >
                    Garantir minha vaga
                    <ArrowRight size={14} className="ml-2" />
                  </a>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lux-button lux-button--sm w-full border-2 border-navy text-navy hover:bg-navy hover:text-white"
                  >
                    <Phone size={13} />
                    <span className="ml-2">Falar no WhatsApp</span>
                  </a>

                  {caravana.pdfUrl && (
                    <a
                      href={caravana.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex w-full items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-amber hover:text-amber-dark"
                    >
                      <Download size={13} />
                      Baixar roteiro em PDF
                    </a>
                  )}
                </div>

                {caravana.arte && (
                  <a
                    href={caravana.arte.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-[28px] border border-cream-dark"
                  >
                    <Image
                      src={caravana.arte.src}
                      alt={caravana.arte.alt}
                      width={1440}
                      height={1800}
                      sizes="(min-width: 1024px) 22vw, 90vw"
                      className="w-full"
                    />
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Formulário */}
      <section id="inscricao" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <span className="eyebrow">Vagas limitadas</span>
              <h2 className="section-title mt-5">
                O grupo é fechado. A vaga é sua.
              </h2>
              <p className="mt-7 leading-7 text-dark/58">
                Esta caravana é conduzida
                {caravana.lider ? ` pelo ${caravana.lider.nome}` : ""} e o número
                de lugares acompanha o tamanho do grupo. Deixe os seus dados
                abaixo e a nossa equipe fala com você para confirmar tudo.
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-dark/15 pt-8">
                <div>
                  <dt className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                    Investimento
                  </dt>
                  <dd className="font-heading text-2xl tracking-[-0.02em] text-dark">
                    {caravana.preco}
                  </dd>
                </div>
                <div>
                  <dt className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                    Duração
                  </dt>
                  <dd className="font-heading text-2xl tracking-[-0.02em] text-dark">
                    {caravana.duracao}
                  </dd>
                </div>
                <div>
                  <dt className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                    Saída
                  </dt>
                  <dd className="text-sm text-dark/62">{caravana.saida}</dd>
                </div>
                <div>
                  <dt className="mb-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-dark/40">
                    Embarque
                  </dt>
                  <dd className="text-sm text-dark/62">
                    {caravana.embarque}
                    {caravana.embarqueCidade && (
                      <>
                        <br />
                        {caravana.embarqueCidade}
                      </>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <LeadForm
              caravanaSlug={caravana.slug}
              caravanaTitulo={tituloCompleto}
              titulo={caravana.formulario.titulo}
              descricao={caravana.formulario.descricao}
              permitirDocumento={caravana.formulario.permitirDocumento}
              documentoAjuda={caravana.formulario.documentoAjuda}
              whatsapp={caravana.whatsapp}
            />
          </div>
        </div>
      </section>

      <FaqAccordion
        items={caravana.faq}
        limit={0}
        showAllLink={false}
        background="cream"
        title="Antes de embarcar."
      />
    </div>
  );
}
