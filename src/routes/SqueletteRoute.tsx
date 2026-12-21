import { Skeleton } from "@/components/ui/skeleton"
import { useLangue } from "@/lib/langue"

/**
 * Attente commune aux routes chargées à la demande (/cv, /bio, /legal-notice).
 *
 * Le `fallback` de `Suspense` valait `null` : le temps que le chunk arrive,
 * `<main>` ne mesurait rien et le pied de page remontait se coller sous la
 * barre de navigation. Le squelette reprend donc la coque partagée par ces
 * pages (`min-h-screen`, mêmes marges, même largeur) pour que la hauteur soit réservée dès la première frame et que le contenu
 * réel s'y substitue sans décalage.
 */
export function SqueletteRoute() {
  const { t } = useLangue()
  return (
    <div className="planche min-h-screen pt-12 md:pt-28" role="status" aria-live="polite">
      <span className="sr-only">{t("Chargement de la page…", "Loading page…")}</span>
      <Skeleton className="h-6 w-44" />
      <Skeleton className="mt-6 h-16 w-4/5 max-w-xl md:h-24" />
      <Skeleton className="mt-14 h-96 w-full" />
    </div>
  )
}
