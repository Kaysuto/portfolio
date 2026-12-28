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
 * `Layout` est monté une seule fois, hors du bloc animé : un parent avec `transform` décrocherait
 * la barre de navigation `fixed` pendant la transition.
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
        {/* Un seul `Suspense` pour toutes les pages chargées à la demande. */}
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
