import { motion } from "framer-motion"
import { Globe } from "lucide-react"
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
 * corriger, il n'a donc plus sa place dans la barre de navigation. Une pastille
 * glisse sous la langue active.
 */
export function LangueController() {
  const { langue, setLangue, t } = useLangue()

  return (
    <div role="group" aria-label={t("Langue du site", "Site language")} className="flex items-center gap-1.5">
      <Globe className="size-3.5 text-muted-foreground" aria-hidden="true" />
      <div className="flex items-center rounded-lg border border-border/60 p-0.5">
        {LANGUES.map(({ code, nom }) => {
          const active = code === langue
          return (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={active}
              onClick={() => setLangue(code)}
              className={cn(
                "relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="langue-pastille"
                  transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                  className="absolute inset-0 rounded-md bg-muted"
                  aria-hidden="true"
                />
              )}
              <span className="relative">{nom}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
