import { useEffect, useState, type ReactNode } from "react"
import { AnimatePresence, motion, type PanInfo, type Variants } from "framer-motion"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { Modal } from "./Modal"
import { Button } from "./button"
import { useLangue } from "@/lib/langue"

/**
 * Bande-annonce chargée au clic seulement : tant qu'on ne lance pas la vidéo,
 * aucune requête ne part vers YouTube. Le lecteur passe ensuite par
 * youtube-nocookie.com, qui ne pose pas de cookie avant la lecture.
 */
function BandeAnnonce({ nom, trailer, fond }: { nom: string; trailer: string; fond: string }) {
  const { t } = useLangue()
  const [lancee, setLancee] = useState(false)

  if (lancee) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${trailer}?autoplay=1&rel=0`}
        title={t(`Bande-annonce de ${nom}`, `${nom} trailer`)}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full bg-black"
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setLancee(true)}
      className="group relative grid aspect-video w-full place-items-center overflow-hidden border-[2.5px] border-foreground bg-muted"
    >
      {/* L'image floutée tient lieu de vignette, pour ne rien demander à YouTube avant le clic. */}
      <img src={fond} alt="" aria-hidden="true" className="absolute inset-0 size-full scale-110 object-cover blur-xl brightness-50" />
      <span className="recitatif papier relative flex items-center gap-2 px-4 py-2.5 font-bold transition-colors duration-100 group-hover:bg-accent">
        <Play className="size-4 fill-current" aria-hidden="true" />
        {t("Voir la bande-annonce", "Watch the trailer")}
      </span>
    </button>
  )
}

/**
 * La fiche suivante arrive du côté où l'on va. `custom` passe par
 * AnimatePresence : la fiche qui sort connaît ainsi le nouveau sens.
 */
const GLISSEMENT: Variants = {
  entree: (sens: number) => ({ opacity: 0, x: sens * 40 }),
  visible: { opacity: 1, x: 0 },
  sortie: (sens: number) => ({ opacity: 0, x: sens * -40 }),
}

/** Au doigt, un glissement plus long que ce seuil (en px) ou plus rapide que cette vitesse change de fiche. */
const SEUIL_GLISSE = 80
const VITESSE_GLISSE = 400

/** Une fiche, déjà traduite : un animé ou un jeu. */
export type ElementFiche = {
  cle: string
  nom: string
  /** Affiche ou icône, en tête de fiche. */
  visuel: ReactNode
  /** Image floutée derrière le bouton de lecture. */
  fond: string
  details: string
  texte: string
  /** Identifiant YouTube ; sans lui, pas de bande-annonce. */
  trailer?: string
  lien: { url: string; libelle: string }
}

/**
 * Fiche d'un animé ou d'un jeu : visuel, texte, bande-annonce et lien.
 * Avec plusieurs éléments dans `liste`, on passe d'une fiche à l'autre sans
 * fermer : flèches à l'écran, flèches du clavier, ou glissement au doigt.
 */
export function Fiche({
  liste,
  index,
  isOpen,
  onClose,
  onIndex,
}: {
  liste: ElementFiche[]
  index: number
  isOpen: boolean
  onClose: () => void
  onIndex: (index: number) => void
}) {
  const { t } = useLangue()
  const [sens, setSens] = useState(1)
  const element = liste[index]
  const navigable = liste.length > 1
  const tactile = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches

  const aller = (pas: 1 | -1) => {
    if (!navigable) return
    setSens(pas)
    onIndex((index + pas + liste.length) % liste.length)
  }

  // Flèches gauche et droite du clavier, tant que la fiche est ouverte.
  useEffect(() => {
    if (!isOpen || !navigable) return
    const clavier = (evenement: KeyboardEvent) => {
      if (evenement.key === "ArrowRight") aller(1)
      if (evenement.key === "ArrowLeft") aller(-1)
    }
    document.addEventListener("keydown", clavier)
    return () => document.removeEventListener("keydown", clavier)
  })

  if (!element) return null

  const glisser = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SEUIL_GLISSE || info.velocity.x < -VITESSE_GLISSE) aller(1)
    else if (info.offset.x > SEUIL_GLISSE || info.velocity.x > VITESSE_GLISSE) aller(-1)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-2xl" className="max-h-[90dvh] overflow-x-hidden overflow-y-auto">
      <AnimatePresence mode="wait" initial={false} custom={sens}>
        <motion.div
          key={element.cle}
          custom={sens}
          variants={GLISSEMENT}
          initial="entree"
          animate="visible"
          exit="sortie"
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          drag={navigable && tactile ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={glisser}
          className="space-y-5"
        >
          <div className="flex items-center gap-4 pr-10">
            {element.visuel}
            <div className="min-w-0">
              <h3 className="text-2xl/tight">{element.nom}</h3>
              <p className="mt-1.5 font-medium text-muted-foreground">{element.details}</p>
            </div>
          </div>

          <p className="text-base/relaxed text-pretty">{element.texte}</p>

          {/* `key` : changer de fiche remet la vidéo à l'arrêt. */}
          {element.trailer && <BandeAnnonce key={element.cle} nom={element.nom} trailer={element.trailer} fond={element.fond} />}
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex items-center justify-between gap-4">
        <a
          href={element.lien.url}
          target="_blank"
          rel="noopener noreferrer"
          className="lien font-bold"
        >
          {element.lien.libelle}
        </a>
        {navigable && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={() => aller(-1)} aria-label={t("Précédent", "Previous")}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            <span className="min-w-14 text-center font-medium tabular-nums">
              {index + 1} / {liste.length}
            </span>
            <Button variant="outline" size="icon" onClick={() => aller(1)} aria-label={t("Suivant", "Next")}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}
