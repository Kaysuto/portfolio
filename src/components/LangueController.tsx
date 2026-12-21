import { useLangue, type Langue } from "@/lib/langue"
import { cn } from "@/lib/utils"

/** Chaque langue s'écrit dans sa propre langue : un anglophone repère « English » sans lire le français. */
const LANGUES: { code: Langue; nom: string }[] = [
  { code: "fr", nom: "Français" },
  { code: "en", nom: "English" },
]

/**
 * Choix de la langue, dans le pied de page. La langue est d'abord détectée
 * depuis le navigateur (voir `lib/langue.ts`) : ce sélecteur ne sert qu'à la
 * corriger, il n'a donc plus sa place dans la barre de navigation.
 */
export function LangueController() {
  const { langue, setLangue, t } = useLangue()

  return (
    <div role="group" aria-label={t("Langue du site", "Site language")} className="flex gap-5">
      {LANGUES.map(({ code, nom }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === langue}
          onClick={() => setLangue(code)}
          className={cn(
            "border-b-4 pt-1 transition-colors duration-100",
            code === langue ? "border-accent font-bold text-foreground" : "border-transparent hover:text-foreground"
          )}
        >
          {nom}
        </button>
      ))}
    </div>
  )
}
