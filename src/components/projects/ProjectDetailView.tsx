'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ExternalLink, ArrowUpRight, FileText, CheckCircle2 } from 'lucide-react';
import Header from '@/src/components/landing/Header';
import Footer from '@/src/components/landing/Footer';
import { Container, Button, StarBullet } from '@/src/components/ui';
import { getProjectBySlug } from '@/src/data/projects';
import { getWhatsAppUrl } from '@/src/config/site';
import { useLanguage } from '@/src/i18n/LanguageContext';

// Vista cliente bilingüe para la ficha completa del proyecto en /projects/[slug]
export default function ProjectDetailView({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const isEs = lang === 'es';
  const project = getProjectBySlug(slug, lang);

  if (!project) return null;

  const whatsappMsg = isEs
    ? `Hola Juan, estuve viendo el caso de ${project.name} y me gustaría cotizar un proyecto similar.`
    : `Hi Juan, I was reviewing the ${project.name} case study and would like to quote a similar project.`;
  const whatsappUrl = getWhatsAppUrl(whatsappMsg);

  const categoryLabel =
    project.category === 'sistemas'
      ? isEs
        ? 'Sistema a Medida'
        : 'Custom System'
      : project.category === 'webs'
        ? isEs
          ? 'Página Web'
          : 'Website'
        : isEs
          ? 'Solución Digital'
          : 'Digital Solution';

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-white font-sans relative w-full overflow-x-clip antialiased">
      {/* Header global sticky */}
      <Header />

      <main className="pt-28 sm:pt-36 pb-24 sm:pb-32">
        <Container>
          {/* Enlace de regreso al índice de proyectos */}
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-soft hover:text-ink transition-colors mb-10 min-h-[44px] py-2 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>{isEs ? 'Volver a proyectos' : 'Back to projects'}</span>
          </Link>

          {/* Cabecera del caso de estudio */}
          <div className="max-w-4xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              <StarBullet size={12} />
              <span>
                {categoryLabel} · {project.year}
              </span>
            </div>

            <h1 className="font-display font-bold text-display-md sm:text-display-lg tracking-[-0.04em] text-ink leading-[1.02] mb-6">
              {project.name}
            </h1>

            <p className="text-body-lg text-ink-soft font-normal leading-relaxed max-w-3xl">
              {project.oneLiner}
            </p>
          </div>

          {/* Barra de metadatos técnicos y enlace en vivo */}
          <div className="bg-surface border border-line rounded-3xl p-6 sm:p-8 mb-16 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-soft block mb-2">
                {isEs ? 'Stack tecnológico' : 'Tech stack'}
              </span>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-xs text-ink bg-bg border border-line px-3 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
              {project.pdfUrl && (
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider bg-emerald-600 text-white hover:bg-emerald-700 px-5 py-3 rounded-full transition-all group"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Ver informe PDF' : 'View PDF Report'}</span>
                </a>
              )}

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider bg-ink text-white hover:bg-[#1C1C1F] px-5 py-3 rounded-full transition-all group"
                >
                  <span>{isEs ? 'Visitar sitio en vivo' : 'Visit live site'}</span>
                  <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </div>

          {/* Bloque de valor comercial */}
          <div className="mb-16 sm:mb-20">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                {isEs ? '¿En qué beneficia a tu negocio?' : 'How it benefits your business'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {(project.businessBenefits || []).map((item, bIdx) => (
                <div
                  key={bIdx}
                  className="bg-surface border border-line rounded-[24px] p-6 sm:p-7 shadow-xs flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center shrink-0 text-accent mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-base sm:text-lg text-ink block leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-body text-ink-soft leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Galería de capturas del sistema */}
          <div className="space-y-8 sm:space-y-12 mb-20 sm:mb-28">
            {project.images.map((img, idx) => (
              <div
                key={idx}
                className="relative w-full aspect-[16/8.5] bg-[#111115] border border-line rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-md"
              >
                <Image
                  src={img}
                  alt={isEs ? `${project.name} captura ${idx + 1}` : `${project.name} screenshot ${idx + 1}`}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className={project.isMobileFormat ? 'object-contain p-4 sm:p-8' : 'object-cover'}
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>

          {/* Cierre de llamado a la acción comercial */}
          <div className="bg-ink text-white rounded-[36px] p-8 sm:p-16 text-center max-w-4xl mx-auto shadow-xl">
            <h2 className="font-display font-semibold text-display-sm sm:text-display-md tracking-[-0.03em] mb-4">
              {isEs ? '¿Quieres un resultado como este para tu negocio?' : 'Want results like this for your business?'}
            </h2>
            <p className="text-body text-white/70 max-w-xl mx-auto mb-8 font-normal">
              {isEs
                ? 'Conversemos directamente por WhatsApp para analizar la arquitectura y presupuesto de tu proyecto.'
                : "Let's chat directly on WhatsApp to scope the architecture and budget for your project."}
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="accent" icon={<ArrowUpRight className="w-4 h-4" />}>
                {isEs ? 'Cotizar mi proyecto' : 'Quote my project'}
              </Button>
            </a>
          </div>
        </Container>
      </main>

      {/* Footer editorial */}
      <Footer />
    </div>
  );
}
