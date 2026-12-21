import { useState } from 'react';
import { Bulle } from '@/components/ui/Bulle';
import { EntetePage } from '@/components/ui/EntetePage';
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal';
import { BioLinksService, type BioLink } from '@/services/bioLinksService';
import { useModal } from '@/hooks/useModal';
import { useSeo } from '@/hooks/useSeo';
import { useLangue, type Bilingue } from '@/lib/langue';

const LIBELLES_CATEGORIE: Record<string, Bilingue> = {
  websites: { fr: 'Sites Web', en: 'Websites' },
  community: { fr: 'Communauté', en: 'Community' },
  social: { fr: 'Social & Plateformes', en: 'Social & platforms' },
  other: { fr: 'Autres', en: 'Other' },
};

export default function BioPage() {
  const { t, l } = useLangue();
  useSeo({
    title: "Kimiya - Bio",
    description: t(
      "Tous les liens de Kimiya : projets, réseaux sociaux, GitHub, Twitch et créations en un seul endroit.",
      "All of Kimiya's links in one place: projects, social media, GitHub, Twitch and creations."
    ),
    path: "/bio",
    type: "profile",
  });

  const [lienSelectionne, setLienSelectionne] = useState<BioLink | null>(null);
  const { isModalOpen, openModal, closeModal } = useModal();

  const liensGroupes = BioLinksService.getGroupedBioLinks();

  return (
    <div className="planche pb-20 pt-12 md:pb-28 md:pt-28">
      <div className="mb-14 grid items-end gap-x-10 gap-y-4 md:mb-16 md:grid-cols-[1fr_auto]">
        <EntetePage titre={t("Mes liens", "My links")} />
        {/* Le personnage présente la page : la queue de sa bulle descend vers lui. */}
        <div className="flex items-end gap-1 md:gap-3">
          <Bulle queue="bas-droite" className="mb-24 px-6 py-4 text-lg font-medium md:mb-32">
            {t("Tous mes liens, au même endroit.", "All my links, in one place.")}
          </Bulle>
          <img src="/stickers/kimiya-salut.png" alt="" width={320} height={320} className="-ml-8 w-36 shrink-0 md:w-48" />
        </div>
      </div>

      <div className="space-y-14">
        {Object.entries(liensGroupes).map(([categorie, liens]) => (
          <section key={categorie} className="grid gap-x-12 gap-y-4 border-t-[2.5px] border-foreground pt-6 md:grid-cols-[16rem_1fr]">
            <h2 className="text-2xl md:text-3xl">
              {LIBELLES_CATEGORIE[categorie] ? l(LIBELLES_CATEGORIE[categorie]) : categorie}
            </h2>
            <ul className="grid gap-x-12 sm:grid-cols-2">
              {liens.map((lien) => (
                <li key={lien.id}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setLienSelectionne(lien);
                      openModal();
                    }}
                    className="group w-full py-3 text-left"
                  >
                    <span className="block text-xl font-bold decoration-accent decoration-4 underline-offset-4 group-hover:underline">
                      {lien.title}
                    </span>
                    {lien.description && <span className="block text-muted-foreground">{l(lien.description)}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {lienSelectionne && (
        <ExternalLinkModal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={lienSelectionne.title}
          subtitle={lienSelectionne.description ? l(lienSelectionne.description) : ''}
          url={lienSelectionne.url}
        />
      )}
    </div>
  );
}
