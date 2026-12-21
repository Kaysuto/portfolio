import { ExternalLinkModal } from "./ExternalLinkModal";
import { useLangue } from "@/lib/langue";

interface TechModalProps {
  isOpen: boolean;
  onClose: () => void;
  techName: string;
  techUrl: string;
  /** Logo de `public/icons/marques`, utilisé si aucune `iconUrl` n'est fournie. */
  techIcon: string;
  iconUrl?: string;
}

export function TechModal({ isOpen, onClose, techName, techUrl, techIcon, iconUrl }: TechModalProps) {
  const { t } = useLangue();
  return (
    <ExternalLinkModal
      isOpen={isOpen}
      onClose={onClose}
      icon={
        <img
          src={iconUrl || `/icons/marques/${techIcon}.svg`}
          alt={techName}
          className="size-6 object-contain"
        />
      }
      title={techName}
      subtitle={t("Visiter le site officiel", "Visit the official website")}
      url={techUrl}
      actionLabel={t("Visiter", "Visit")}
      linkLabel={t("Lien officiel :", "Official link:")}
    />
  );
}
