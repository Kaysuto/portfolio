import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { useLangue } from "@/lib/langue"

interface EntetePageProps {
  titre: ReactNode
  /** Vers où revenir : l'accueil, sauf indication contraire. */
  retour?: { libelle: string; onClick: () => void }
  children?: ReactNode
}

/** En-tête commun aux pages secondaires : le retour, le titre, puis ce que la page y ajoute. */
export function EntetePage({ titre, retour, children }: EntetePageProps) {
  const { t } = useLangue()
  return (
    <header>
      <Link to="/" onClick={retour?.onClick} className="lien font-medium">
        {retour?.libelle ?? t("Retour à l'accueil", "Back to home")}
      </Link>
      <h1 className="mt-6 text-[clamp(2.75rem,8vw,6rem)]">{titre}</h1>
      {children}
    </header>
  )
}
