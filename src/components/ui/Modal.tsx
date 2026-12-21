import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { EASE_OUT } from '@/lib/animations';
import { useLangue } from '@/lib/langue';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidth?: string;
  className?: string;
  isClosing?: boolean; // Gardé pour compatibilité mais géré par AnimatePresence
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-lg",
  className = "",
}: ModalProps) {
  const { t } = useLangue();
  // Gestion du scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Clavier et lecteur d'écran : la page derrière devient inerte, le focus entre
  // dans la modale, puis revient au bouton qui l'a ouverte.
  const panneauRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const declencheur = document.activeElement;
    const racine = document.getElementById('root');
    racine?.setAttribute('inert', '');
    panneauRef.current?.focus();
    return () => {
      racine?.removeAttribute('inert');
      if (declencheur instanceof HTMLElement) declencheur.focus({ preventScroll: true });
    };
  }, [isOpen]);

  // Fermeture avec Escape
  useEffect(() => {
    if (!isOpen) return;
    const gererEchap = (evenement: KeyboardEvent) => {
      if (evenement.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', gererEchap);
    return () => document.removeEventListener('keydown', gererEchap);
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence mode="wait">
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-6">
          {/* Arrière-plan */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#150e18]/70"
          />

          {/* Panneau de la modale */}
          <motion.div
            ref={panneauRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className={cn(
              "relative w-full overflow-hidden border-[2.5px] border-foreground bg-popover text-popover-foreground outline-none",
              maxWidth,
              className
            )}
            role="dialog"
            aria-modal="true"
            onClick={(evenement) => evenement.stopPropagation()}
          >
            {/* Bouton de fermeture */}
            <button
              onClick={onClose}
              className="absolute right-2 top-2 z-50 grid size-11 place-items-center hover:bg-accent hover:text-accent-foreground -outline-offset-3"
              aria-label={t("Fermer", "Close")}
            >
              <X className="size-5" />
            </button>

            <div className="p-5 sm:p-6">
              {title && (
                <h2 className="mb-4 pr-10 text-2xl">
                  {title}
                </h2>
              )}
              <div className="relative">
                {children}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

