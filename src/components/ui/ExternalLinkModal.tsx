import type { ReactNode } from "react";
import { Modal } from "./Modal";
import { Button } from "./button";
import { useLangue } from "@/lib/langue";

interface ExternalLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Visuel affiché en tête (icône, logo, image…). */
  icon?: ReactNode;
  title: string;
  subtitle: string;
  url: string;
  /** Libellé du bouton de confirmation (« Ouvrir » par défaut, traduit). */
  actionLabel?: string;
  /** Intitulé au-dessus de l'URL (« Lien externe : » par défaut, traduit). */
  linkLabel?: string;
}

/**
 * Interstitiel de confirmation avant d'ouvrir un lien externe.
 *
 * Toutes les modales de sortie du site (GitHub, Discord, Ko-fi,
 * démos de projets, sites des technologies) partagent cette présentation :
 * en-tête illustré, URL en clair, puis « Annuler / Ouvrir ».
 */
export function ExternalLinkModal({
  isOpen,
  onClose,
  icon,
  title,
  subtitle,
  url,
  actionLabel,
  linkLabel,
}: ExternalLinkModalProps) {
  const { t } = useLangue();
  const ouvrirLien = () => {
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="space-y-5">
        <div className="flex items-center gap-4 pr-10">
          {/* Fond papier : plusieurs logos sont noirs. */}
          {icon && <div className="papier grid size-14 shrink-0 place-items-center border-2 border-foreground">{icon}</div>}
          <div className="min-w-0">
            <h3 className="text-2xl/tight">{title}</h3>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>
        </div>

        <p>
          <span className="block font-medium">{linkLabel ?? t("Lien externe :", "External link:")}</span>
          <span className="block break-all text-muted-foreground">{url}</span>
        </p>

        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={onClose} className="flex-1">
            {t("Annuler", "Cancel")}
          </Button>
          <Button type="button" onClick={ouvrirLien} className="flex-1">
            {actionLabel ?? t("Ouvrir", "Open")}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
