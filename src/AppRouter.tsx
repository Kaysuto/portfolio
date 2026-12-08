import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Suspense } from 'react';
import { PortfolioApp } from '@/PortfolioApp';
import { BioPage, CVPage, MentionsLegales, ProjetPage } from '@/routes/lazyRoutes';
import { SqueletteRoute } from '@/routes/SqueletteRoute';
import { Layout } from '@/components/Layout';
import { ScrollToTop } from '@/components/ScrollToTop';
import { EASE_OUT } from '@/lib/animations';

const variantesPage = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease: EASE_OUT } },
};

/**
 * Seul le contenu de page est animé.
 *
 * Auparavant chaque `Route` montait sa propre instance de `Layout`, si bien que
 * la barre de navigation et le pied de page étaient détruits puis reconstruits
 * à chaque navigation — et surtout, ils se retrouvaient à l'intérieur du bloc
 * animé. Or un ancêtre porteur d'un `transform` devient le bloc conteneur de
 * ses descendants `position: fixed` : le temps de la transition, la barre
 * cessait d'être ancrée au viewport et traversait l'écran (mesuré : de -797 px
 * à 12 px depuis une page défilée).
 *
 * `Layout` est donc monté une seule fois, au-dessus des routes.
 */
const RoutesAnimees: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        variants={variantesPage}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        {/*
          Une seule frontière `Suspense` au-dessus des routes : les trois pages
          à la demande partagent la même attente, et l'accueil — importé
          directement — n'a pas de chunk à attendre ici (ses sections ont leurs
          propres frontières).
        */}
        <Suspense fallback={<SqueletteRoute />}>
          <Routes location={location}>
            <Route path="/" element={<PortfolioApp />} />
            <Route path="/bio" element={<BioPage />} />
            <Route path="/cv" element={<CVPage />} />
            <Route path="/legal-notice" element={<MentionsLegales />} />
            <Route path="/projets/:slug" element={<ProjetPage />} />

            {/* 404 : redirection vers l'accueil */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <RoutesAnimees />
      </Layout>
    </BrowserRouter>
  );
};

export default AppRouter;
