import { useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { AnimatePresence, motion, useInView } from "framer-motion"
import { CodeXml, Cpu, Megaphone, Server, type LucideIcon } from "lucide-react"
import { GitHubModal } from "@/components/ui/GitHubModal"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { ParagrapheRevele } from "@/components/immersion/Texte"
import { EASE_OUT, fadeInUp, staggerContainer, VIEWPORT } from "@/lib/animations"
import { useLangue, type Bilingue } from "@/lib/langue"
import { cn } from "@/lib/utils"

/**
 * Qui je suis : le pseudo, l'âge, le métier et les projets. L'employeur n'est
 * jamais nommé : c'est privé.
 */
const PRESENTATION: Bilingue = {
  fr: "On me connaît sous le pseudo Kaysuto, mais tout le monde m'appelle Kimiya. À 24 ans, j'ai déjà trois ans de datacenter derrière moi. Aujourd'hui informaticien polyvalent, je jongle entre le support, le réseau et les applis internes. À côté, je code depuis 13 ans, avec pas mal d'automatisation pour aller plus vite. Je conçois mes projets, je les développe, je les héberge sur mes propres serveurs et je les maintiens.",
  en: "I go by Kaysuto online, but everyone calls me Kimiya. At 24, I already have three years in a data center behind me. Now an IT generalist, I juggle support, networking and internal apps. On the side, I've been coding for 13 years, with plenty of automation to move faster. I design my projects, build them, host them on my own servers and keep them running.",
}
/**
 * D'où vient chaque compétence. Deux diplômes, un poste en datacenter, et le
 * développement fullstack, appris sur mes propres projets.
 */
const PARCOURS: { quand: Bilingue; source: Bilingue; acquis: Bilingue; icone: LucideIcon }[] = [
  {
    quand: { fr: "2020", en: "2020" },
    source: { fr: "Bac pro électrotechnique (MELEC)", en: "Vocational diploma in electrical engineering (MELEC)" },
    acquis: { fr: "Les objets connectés", en: "Connected devices" },
    icone: Cpu,
  },
  {
    quand: { fr: "2022", en: "2022" },
    source: {
      fr: "Titre pro assistant web marketing, stage en marketing digital chez Naturopeps",
      en: "Web marketing assistant certification, digital marketing internship at Naturopeps",
    },
    acquis: { fr: "Le référencement et l'animation de communauté", en: "SEO and community management" },
    icone: Megaphone,
  },
  {
    quand: { fr: "2023 – 2026", en: "2023 – 2026" },
    source: { fr: "Technicien datacenter", en: "Data center technician" },
    acquis: { fr: "Les systèmes et les réseaux", en: "Systems and networks" },
    icone: Server,
  },
  {
    quand: { fr: "En continu", en: "Ongoing" },
    source: { fr: "Mes propres projets", en: "My own projects" },
    acquis: { fr: "Le développement fullstack et l'automatisation", en: "Full-stack development and automation" },
    icone: CodeXml,
  },
]

const TUILE = "rounded-2xl border border-border bg-card"

/**
 * Le parcours en onglets, façon stories : la barre de l'étape affichée se
 * remplit, et l'étape suivante prend la place à la fin. Le défilement s'arrête
 * au survol, au focus, hors de l'écran, et pour de bon dès qu'on choisit une
 * étape. Sous « réduire les animations », la barre ne se remplit pas : rien ne
 * défile tout seul.
 */
function Parcours() {
  const { t, l } = useLangue()
  const [etape, setEtape] = useState(0)
  const [auto, setAuto] = useState(true)
  const [survol, setSurvol] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { amount: 0.5 })
  const onglets = useRef<(HTMLButtonElement | null)[]>([])
  const enPause = survol || !visible

  const choisir = (index: number, focus = false) => {
    setAuto(false)
    setEtape(index)
    if (focus) onglets.current[index]?.focus()
  }

  // Flèches gauche et droite, Début et Fin : le clavier attendu d'une liste d'onglets.
  const clavier = (evenement: KeyboardEvent) => {
    const cible = { ArrowRight: etape + 1, ArrowLeft: etape - 1, Home: 0, End: PARCOURS.length - 1 }[evenement.key]
    if (cible === undefined) return
    evenement.preventDefault()
    choisir((cible + PARCOURS.length) % PARCOURS.length, true)
  }

  const { quand, source, acquis, icone: Icone } = PARCOURS[etape]

  return (
    <div ref={ref} onPointerEnter={() => setSurvol(true)} onPointerLeave={() => setSurvol(false)} onFocus={() => setSurvol(true)} onBlur={() => setSurvol(false)}>
      <div role="tablist" aria-label={t("Mon parcours", "My background")} onKeyDown={clavier} className="grid grid-cols-4 gap-2">
        {PARCOURS.map((etapeParcours, index) => {
          const active = index === etape
          return (
            <button
              key={etapeParcours.source.fr}
              ref={(bouton) => {
                onglets.current[index] = bouton
              }}
              type="button"
              role="tab"
              id={`parcours-onglet-${index}`}
              aria-selected={active}
              aria-controls="parcours-panneau"
              tabIndex={active ? 0 : -1}
              onClick={() => choisir(index)}
              className="group flex flex-col gap-2.5 rounded-sm pb-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="block h-[3px] overflow-hidden rounded-full bg-border">
                {/* Étapes vues : pleines. Étape affichée : se remplit en mode auto, pleine sinon. */}
                <span
                  key={active ? `actif-${etape}` : "repos"}
                  onAnimationEnd={active ? () => setEtape((etape + 1) % PARCOURS.length) : undefined}
                  style={{ animationPlayState: enPause ? "paused" : "running" }}
                  className={cn(
                    "block h-full origin-left rounded-full bg-accent",
                    index < etape || (active && !auto) ? "scale-x-100" : "scale-x-0",
                    active && auto && "motion-safe:animate-[remplit-onglet_4.5s_linear_forwards]"
                  )}
                />
              </span>
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums transition-colors sm:text-xs",
                  active ? "text-accent-texte" : "text-muted-foreground group-hover:text-foreground"
                )}
              >
                {l(etapeParcours.quand)}
              </span>
            </button>
          )
        })}
      </div>

      <div
        id="parcours-panneau"
        role="tabpanel"
        aria-labelledby={`parcours-onglet-${etape}`}
        className="mt-4 flex min-h-28 items-center gap-5 overflow-hidden rounded-2xl border border-border bg-card px-5 py-5 sm:px-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={etape}
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="flex flex-1 items-center gap-5"
          >
            <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-texte">
              <Icone className="size-6" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="sr-only">{l(quand)} : </span>
              <span className="block text-lg font-semibold tracking-tight text-foreground text-balance md:text-2xl">{l(acquis)}</span>
              <span className="mt-1 block text-sm/relaxed text-muted-foreground text-pretty">{l(source)}</span>
            </span>
            <span aria-hidden="true" className="hidden font-mono text-4xl font-medium tabular-nums text-foreground/10 sm:block">
              {String(etape + 1).padStart(2, "0")}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Intitule({ children }: { children: ReactNode }) {
  return <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{children}</h3>
}

const LIEN_TEXTE =
  "rounded-sm text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function AboutSection() {
  // Comme partout sur le site, GitHub s'ouvre après une confirmation.
  const [modale, setModale] = useState<"github" | null>(null)
  const { langue, t, l } = useLangue()

  return (
    <section id="apropos" className="py-10 lg:py-14 px-6 lg:px-12 relative">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={staggerContainer}
      >
        {/*
          Qui je suis : portrait à gauche, texte à droite. Sur mobile, le texte
          passe avant le portrait. Les projets restent dans leur section.
        */}
        <div className="grid items-center gap-8 md:grid-cols-[14rem_1fr] md:gap-10 lg:grid-cols-[16rem_1fr]">
          <div className="md:col-start-2 md:row-start-1">
            <SectionHeading
              className="mb-5 md:mb-5"
              title={t(<>À propos de <span className="text-accent-texte">moi</span></>, <>About <span className="text-accent-texte">me</span></>)}
            />
            <motion.div variants={fadeInUp}>
              <ParagrapheRevele
                key={langue}
                texte={l(PRESENTATION)}
                className="max-w-[62ch] text-base font-normal leading-relaxed text-foreground text-pretty md:text-lg md:leading-relaxed"
              />
            </motion.div>
          </div>

          <motion.figure
            variants={fadeInUp}
            className={cn(
              TUILE,
              "relative flex aspect-square max-w-sm flex-col justify-end overflow-hidden md:col-start-1 md:row-start-1 md:aspect-[4/5] md:max-w-none"
            )}
          >
            {/* Halo sable derrière le personnage, plus dense au niveau du buste. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_55%,color-mix(in_oklch,var(--accent)_28%,transparent),transparent_72%)]"
            />
            <img
              src="/personnage/kimiya-portrait.webp"
              alt={t("Portrait de Kimiya, dessiné", "Illustrated portrait of Kimiya")}
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
              className="absolute inset-x-0 top-0 bottom-11 h-[calc(100%-2.75rem)] w-full object-cover object-top [mask-image:linear-gradient(#000_70%,transparent)]"
            />
            <figcaption className="relative flex items-baseline justify-between gap-4 border-t border-border px-4 py-3 text-sm text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-texte">France</span>
              <button type="button" onClick={() => setModale("github")} className={LIEN_TEXTE}>
                GitHub
              </button>
            </figcaption>
          </motion.figure>

        </div>

        {/* Le parcours, en onglets qui défilent seuls, sur toute la largeur. */}
        <motion.div variants={fadeInUp} className="mt-16 md:mt-20">
          <Intitule>{t("Mon parcours", "My background")}</Intitule>
          <div className="mt-6">
            <Parcours />
          </div>
        </motion.div>
      </motion.div>

      <GitHubModal isOpen={modale === "github"} onClose={() => setModale(null)} />
    </section>
  )
}
