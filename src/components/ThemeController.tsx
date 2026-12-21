import { Sun, Moon } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { cn } from "@/lib/utils"
import { useLangue } from "@/lib/langue"
import { CLASSE_ONGLET } from "./classeOnglet"

interface ThemeControllerProps {
  /**
   * `icone` : bouton de la barre de navigation.
   * `onglet` : même gabarit que les entrées de la barre mobile du bas.
   */
  variante?: "icone" | "onglet"
}

export function ThemeController({ variante = "icone" }: ThemeControllerProps) {
  const { theme, setTheme } = useTheme()
  const { t } = useLangue()
  const estSombre = theme === "dark"
  const Icone = estSombre ? Moon : Sun

  const basculer = () => setTheme(estSombre ? "light" : "dark")
  const libelleAccessible = estSombre
    ? t("Passer en mode clair", "Switch to light mode")
    : t("Passer en mode sombre", "Switch to dark mode")

  if (variante === "onglet") {
    return (
      <button onClick={basculer} aria-label={libelleAccessible} className={cn(CLASSE_ONGLET, "border-transparent font-medium text-muted-foreground")}>
        <Icone className="size-5 shrink-0" aria-hidden="true" />
        {/* Libellé fixe et non « Clair »/« Sombre » : sa longueur ne doit pas bouger d'une bascule à l'autre. */}
        <span>{t("Thème", "Theme")}</span>
      </button>
    )
  }

  return (
    <button onClick={basculer} aria-label={libelleAccessible} className="grid w-11 place-items-center hover:text-accent-texte -outline-offset-3">
      <Icone className="size-5" aria-hidden="true" />
    </button>
  )
}
