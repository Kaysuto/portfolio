import { ExternalLinkModal } from "./ExternalLinkModal";
import { useLangue } from "@/lib/langue";

interface TechModalProps {
  isOpen: boolean;
  onClose: () => void;
  techName: string;
  techUrl: string;
  iconUrl?: string;
}

export function TechModal({ isOpen, onClose, techName, techUrl, iconUrl }: TechModalProps) {
  const { t } = useLangue();
  return (
    <ExternalLinkModal
      isOpen={isOpen}
      onClose={onClose}
      icon={iconUrl && <img src={iconUrl} alt="" className="size-8 object-contain" />}
      title={techName}
      subtitle={t("Visiter le site officiel", "Visit the official website")}
      url={techUrl}
      actionLabel={t("Visiter", "Visit")}
      linkLabel={t("Lien officiel :", "Official link:")}
    />
  );
}
