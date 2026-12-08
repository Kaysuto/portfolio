import { useEffect, useRef, useState, type CSSProperties } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type Variants } from "framer-motion"
import { ArrowRight, X } from "lucide-react"
import { TechModal } from "@/components/ui/TechModal"
import { SectionHeading, RailLabel } from "@/components/ui/SectionHeading"
import { EASE_OUT, fadeInUp, staggerContainer, VIEWPORT } from "@/lib/animations"
import { STRATES, type Strate, type Tech } from "@/data/stack"
import { useLangue } from "@/lib/langue"

const TOTAL_TECHNOS = STRATES.reduce((total, strate) => total + strate.techs.length, 0)

/** Les chiffres de la section, en pastilles plutôt qu'en ligne de code. */
const CHIFFRES = [
  { valeur: TOTAL_TECHNOS, libelle: { fr: "technologies", en: "technologies" } },
  { valeur: STRATES.length, libelle: { fr: "couches", en: "layers" } },
]

/**
 * Puce d'une technologie. Cliquable : la modale rappelle le nom et l'URL avant
 * d'envoyer l'internaute hors du site.
 */
function PuceTech({ tech, onClic }: { tech: Tech; onClic: (tech: Tech) => void }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => onClic(tech)}
      className="flex items-center gap-2 h-9 px-3 bg-background border border-border rounded-md hover:bg-muted hover:border-accent/40 transition-colors cursor-pointer group"
    >
      <img
        src={tech.iconUrl || `https://cdn.simpleicons.org/${tech.slug}`}
        alt=""
        aria-hidden="true"
        className={`size-4 grayscale group-hover:grayscale-0 transition-[filter] object-contain ${classeIcone(tech)}`}
      />
      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
        {tech.name}
      </span>
    </motion.button>
  )
}

/**
 * Marques dont la couleur officielle est noire ou presque (Simple Icons) : sur
 * fond sombre, elles passent en blanc. Les autres gardent leur vraie couleur,
 * y compris au survol — les blanchir toutes effaçait le bleu de React, l'orange
 * de Cloudflare, etc.
 */
const MARQUES_SOMBRES = new Set(["nextdotjs", "tanstack", "shadcnui", "framer", "rust", "vercel", "jetbrains", "github", "obsstudio", "apple"])

/** Classe d'une icône Simple Icons de marque sombre, à blanchir en thème sombre. */
const classeIcone = (tech: Tech) => (!tech.iconUrl && MARQUES_SOMBRES.has(tech.slug) ? "dark:brightness-0 dark:invert" : "")

/** Nombre de technos de la couche : il monte de zéro quand la carte entre à l'écran, façon NumberFlow. */
function Compteur({ valeur }: { valeur: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true, amount: 0.6 })
  const reduit = useReducedMotion()
  const compte = useMotionValue(0)
  const arrondi = useTransform(compte, (v) => Math.round(v))

  useEffect(() => {
    if (!visible) return
    const controles = animate(compte, valeur, { duration: reduit ? 0 : 1.1, ease: EASE_OUT })
    return () => controles.stop()
  }, [visible, reduit, valeur, compte])

  return (
    <span ref={ref} className="text-3xl font-semibold tracking-[-0.04em] text-foreground tabular-nums">
      <motion.span aria-hidden="true">{arrondi}</motion.span>
      <span className="sr-only">{valeur}</span>
    </span>
  )
}

/**
 * Une couche de la stack, repliée : ses cinq technos principales en pile, le
 * reste en compte. Au survol, la pile s'écarte en cascade ; au clic, la carte
 * s'ouvre en panneau (même `layoutId`).
 */
function CarteCouche({ strate, onOuvrir }: { strate: Strate; onOuvrir: (strate: Strate) => void }) {
  const { t, l } = useLangue()
  const apercu = strate.techs.slice(0, 5)
  const reste = strate.techs.length - apercu.length

  return (
    <motion.li variants={fadeInUp} className="relative z-10">
      <motion.button
        layoutId={`couche-${strate.id}`}
        type="button"
        onClick={() => onOuvrir(strate)}
        aria-haspopup="dialog"
        aria-label={t(`${l(strate.title)} : voir les ${strate.techs.length} technologies`, `${l(strate.title)}: see all ${strate.techs.length} technologies`)}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 text-left transition-[border-color,scale] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-accent/45 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="relative text-xl font-semibold tracking-tight text-foreground">{l(strate.title)}</span>
        <span className="relative mt-2 text-sm/relaxed text-muted-foreground">{l(strate.resume)}</span>

        {/* Pile d'icônes : chaque pastille glisse d'un cran de plus que la précédente, avec 25 ms de retard. */}
        <span aria-hidden="true" className="relative mt-6 flex items-center">
          {[...apercu, null].map((tech, k) => (
            <span
              key={tech?.name ?? "reste"}
              style={{ "--k": k } as CSSProperties}
              className="group/icone relative grid size-11 shrink-0 place-items-center rounded-full border-2 border-card bg-muted not-first:-ml-3 transition-[translate] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [transition-delay:calc(var(--k)*25ms)] group-hover:translate-x-[calc(var(--k)*0.875rem)] hover:z-10 motion-reduce:transition-none"
            >
              {/* Info-bulle : la première s'aligne à gauche pour ne pas être rognée par le bord de la carte. */}
              <span
                className={`pointer-events-none absolute bottom-full mb-2 translate-y-1 scale-95 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 transition-[opacity,translate,scale] duration-150 ease-out group-hover/icone:translate-y-0 group-hover/icone:scale-100 group-hover/icone:opacity-100 ${k === 0 ? "left-0 origin-bottom-left" : "left-1/2 origin-bottom -translate-x-1/2"}`}
              >
                {tech ? tech.name : t(`Et ${reste} autres`, `And ${reste} more`)}
              </span>
              {tech ? (
                <img
                  src={tech.iconUrl || `https://cdn.simpleicons.org/${tech.slug}`}
                  alt=""
                  loading="lazy"
                  className={`size-5 object-contain ${classeIcone(tech)}`}
                />
              ) : (
                <span className="font-mono text-xs text-accent-texte">+{reste}</span>
              )}
            </span>
          ))}
        </span>

        <span className="relative mt-6 flex items-baseline gap-2 border-t border-border/60 pt-4">
          <Compteur valeur={strate.techs.length} />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">technos</span>
          <span className="ml-auto flex items-center gap-1 text-sm text-accent-texte">
            {t("Tout voir", "See all")}
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </span>
      </motion.button>
    </motion.li>
  )
}

const cascadePuces: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.025, delayChildren: 0.15 } } }
const entreePuce: Variants = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4, ease: EASE_OUT } },
}

/** La couche ouverte : la carte s'agrandit en panneau, puis ses technos arrivent en cascade. */
function PanneauCouche({
  strate,
  onFermer,
  onClicTech,
  techOuverte,
}: {
  strate: Strate
  onFermer: () => void
  onClicTech: (tech: Tech) => void
  techOuverte: boolean
}) {
  const { t, l } = useLangue()
  const boutonFermer = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    boutonFermer.current?.focus({ preventScroll: true })
    const precedent = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = precedent
    }
  }, [])

  // Échap ferme le panneau, sauf si la fiche d'une techno est ouverte par-dessus : c'est elle qui se ferme.
  useEffect(() => {
    const gererEchap = (evenement: KeyboardEvent) => {
      if (evenement.key === "Escape" && !techOuverte) onFermer()
    }
    document.addEventListener("keydown", gererEchap)
    return () => document.removeEventListener("keydown", gererEchap)
  }, [onFermer, techOuverte])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onFermer}
        className="absolute inset-0 bg-background/70 backdrop-blur-xs"
      />
      <motion.div
        layoutId={`couche-${strate.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`couche-titre-${strate.id}`}
        transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-accent/40 bg-card p-6 shadow-2xl md:p-8"
      >
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.1 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
          <div className="flex items-start justify-between gap-4">
            <h3 id={`couche-titre-${strate.id}`} className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {l(strate.title)}
            </h3>
            <button
              ref={boutonFermer}
              type="button"
              onClick={onFermer}
              aria-label={t("Fermer", "Close")}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-sm/relaxed text-muted-foreground md:text-base/relaxed">{l(strate.resume)}</p>

          <motion.ul variants={cascadePuces} initial="hidden" animate="visible" className="mt-6 flex flex-wrap gap-2">
            {strate.techs.map((tech) => (
              <motion.li key={tech.name} variants={entreePuce}>
                <PuceTech tech={tech} onClic={onClicTech} />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </div>,
    document.body
  )
}

export function StackSection() {
  const { t, l } = useLangue()
  const [techSelectionnee, setTechSelectionnee] = useState<Tech | null>(null)
  const [estModaleOuverte, setEstModaleOuverte] = useState(false)

  const [coucheOuverte, setCoucheOuverte] = useState<Strate | null>(null)
  const declencheur = useRef<HTMLElement | null>(null)

  const ouvrirCouche = (strate: Strate) => {
    declencheur.current = document.activeElement as HTMLElement | null
    setCoucheOuverte(strate)
  }
  const fermerCouche = () => {
    setCoucheOuverte(null)
    declencheur.current?.focus({ preventScroll: true })
  }

  const gererClicTech = (tech: Tech) => {
    setTechSelectionnee(tech)
    setEstModaleOuverte(true)
  }

  return (
    <section id="stack" className="py-10 lg:py-14 px-6 lg:px-12 relative">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={staggerContainer}
      >
        <SectionHeading
          title={t(<>Ma <span className="text-accent-texte">stack</span></>, <>My <span className="text-accent-texte">stack</span></>)}
          lead={t(
            "Ce que j'utilise pour construire mes projets et les faire tourner.",
            "What I use to build my projects and keep them running."
          )}
          className="mb-8"
        />

        <motion.ul variants={fadeInUp} className="mb-8 flex flex-wrap gap-2">
          {CHIFFRES.map(({ valeur, libelle }) => (
            <li
              key={libelle.fr}
              className="flex items-baseline gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground"
            >
              <span className="text-base font-semibold tabular-nums text-foreground">{valeur}</span>
              {l(libelle)}
            </li>
          ))}
        </motion.ul>

        {/* Les strates du produit, du front au serveur */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-start pt-10 border-t border-border/60"
        >
          <RailLabel>{t("Du front au serveur", "From front end to server")}</RailLabel>

          {/*
            Trois cartes reliées par un filet : une lueur le parcourt du front
            vers le serveur. Les cartes, opaques, ne le laissent voir que dans
            les interstices.
          */}
          <div className="relative mt-8 w-full">
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 hidden h-px overflow-hidden bg-border md:block">
              <span className="absolute inset-0 bg-[linear-gradient(90deg,transparent_45%,var(--accent)_50%,transparent_55%)] motion-safe:animate-[flux-couches_5s_linear_infinite]" />
            </span>
            <ol className="relative grid gap-4 md:grid-cols-3 md:gap-6">
              {STRATES.map((strate) => (
                <CarteCouche key={strate.id} strate={strate} onOuvrir={ouvrirCouche} />
              ))}
            </ol>
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {coucheOuverte && (
          <PanneauCouche
            key={coucheOuverte.id}
            strate={coucheOuverte}
            onFermer={fermerCouche}
            onClicTech={gererClicTech}
            techOuverte={estModaleOuverte}
          />
        )}
      </AnimatePresence>

      <TechModal
        isOpen={estModaleOuverte && !!techSelectionnee}
        onClose={() => {
          setEstModaleOuverte(false)
          setTimeout(() => setTechSelectionnee(null), 500)
        }}
        techName={techSelectionnee?.name ?? ""}
        techUrl={techSelectionnee?.url ?? ""}
        techIcon={techSelectionnee?.slug ?? ""}
        iconUrl={techSelectionnee?.iconUrl}
      />
    </section>
  )
}
