import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { BackToTop } from './BackToTop';
import { LecteurAudio } from './LecteurAudio';
import { Toaster } from './ui/sonner';
import { MotionConfig } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    // « réduire les animations » du système : Framer coupe alors tous les
    // déplacements du site et ne garde que les fondus.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-foreground relative overflow-x-clip theme-fade bg-background">
        {/* La réserve de la barre d'onglets mobile est dans le pied de page, qui descend jusqu'au bord. */}
        <div>
          <Navbar />
          <main className="theme-fade" role="main">
            {children}
          </main>
          <Footer />
        </div>
        <BackToTop />
        {/* Monté ici, hors des routes : le morceau ne s'interrompt pas quand on
            passe de l'accueil au CV. */}
        <LecteurAudio />
        <Toaster />
      </div>
    </MotionConfig>
  );
}
