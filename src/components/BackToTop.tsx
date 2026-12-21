import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useLangue } from "@/lib/langue"

/**
 * Bouton « retour en haut » — apparaît après défilement.
 * Placé au-dessus de la nav mobile pour éviter tout chevauchement.
 */
export function BackToTop() {
  const [estVisible, setEstVisible] = useState(false)
  const mouvementReduit = useReducedMotion()
  const { t } = useLangue()

  useEffect(() => {
    const surDefilement = () => setEstVisible(window.scrollY > 600)
    window.addEventListener("scroll", surDefilement, { passive: true })
    surDefilement()
    return () => window.removeEventListener("scroll", surDefilement)
  }, [])

  const defilerVersHaut = () => {
    window.scrollTo({ top: 0, behavior: mouvementReduit ? "auto" : "smooth" })
  }

  return (
    <AnimatePresence>
      {estVisible && (
        <motion.button
          type="button"
          onClick={defilerVersHaut}
          aria-label={t("Retour en haut de la page", "Back to top")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 8.25rem)" }}
          className="fixed right-4 z-30 grid size-11 place-items-center border-2 border-foreground bg-background hover:bg-accent hover:text-accent-foreground md:bottom-5!"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
