'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/src/components/landing/Header';
import Footer from '@/src/components/landing/Footer';
import { Container, Button, Eyebrow } from '@/src/components/ui';
import { useLanguage } from '@/src/i18n/LanguageContext';

// Página 404 personalizada con soporte bilingüe
export default function NotFound() {
  const { lang } = useLanguage();
  const isEs = lang === 'es';

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-white font-sans relative w-full overflow-x-clip antialiased flex flex-col justify-between">
      <Header />

      <main className="pt-32 sm:pt-44 pb-20 sm:pb-32 my-auto">
        <Container>
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
            
            <Eyebrow text={isEs ? 'Error 404 · Ruta no encontrada' : 'Error 404 · Route not found'} rotateStar={true} className="mb-6" />

            <span className="font-display font-bold text-display-xl text-muted/30 select-none leading-none mb-2">
              404
            </span>

            <h1 className="font-display font-semibold text-display-md tracking-[-0.04em] text-ink leading-tight mb-4">
              {isEs ? 'Página no encontrada' : 'Page not found'}
            </h1>

            <p className="text-body-lg text-ink-soft font-normal leading-relaxed mb-8">
              {isEs
                ? 'La dirección que buscas no existe o ha sido reestructurada. Puedes regresar al portafolio para continuar explorando.'
                : 'The page you are looking for does not exist or has been moved. You can return to the portfolio to keep exploring.'}
            </p>

            <Link href="/#inicio">
              <Button variant="primary" icon={<ArrowLeft className="w-4 h-4" />}>
                {isEs ? 'Volver al inicio' : 'Back to home'}
              </Button>
            </Link>

          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
