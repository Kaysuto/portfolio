import { useState, type ReactNode } from "react"
import { motion, type Variants } from "framer-motion"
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
const PARCOURS: { quand: Bilingue; source: Bilingue; acquis: Bilingue }[] = [
  {
    quand: { fr: "2020", en: "2020" },
    source: { fr: "Bac pro électrotechnique (MELEC)", en: "Vocational diploma in electrical engineering (MELEC)" },
    acquis: { fr: "Les objets connectés", en: "Connected devices" },
  },
  {
    quand: { fr: "2022", en: "2022" },
    source: {
      fr: "Titre pro assistant web marketing, stage en marketing digital chez Naturopeps",
      en: "Web marketing assistant certification, digital marketing internship at Naturopeps",
    },
    acquis: { fr: "Le référencement et l'animation de communauté", en: "SEO and community management" },
  },
  {
    quand: { fr: "2023 – 2026", en: "2023 – 2026" },
    source: { fr: "Technicien datacenter", en: "Data center technician" },
    acquis: { fr: "Les systèmes et les réseaux", en: "Systems and networks" },
  },
  {
    quand: { fr: "En continu", en: "Ongoing" },
    source: { fr: "Mes propres projets", en: "My own projects" },
    acquis: { fr: "Le développement fullstack et l'automatisation", en: "Full-stack development and automation" },
  },
]

const TUILE = "rounded-2xl border border-border bg-card"

/** La ligne du parcours se trace de gauche à droite (de haut en bas sur mobile) avant que les étapes n'arrivent. */
const trait: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.1, ease: EASE_OUT } },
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

        {/*
          Le parcours, en frise sur toute la largeur : une ligne qui se trace,
          un point par étape. Sur mobile, la frise devient verticale. La
          dernière étape n'est pas finie : son point bat doucement.
        */}
        <motion.div variants={fadeInUp} className="mt-16 md:mt-20">
          <Intitule>{t("Mon parcours", "My background")}</Intitule>
        </motion.div>
        <motion.ol
          variants={staggerContainer}
          className="relative mt-8 grid gap-8 before:absolute before:inset-y-1 before:left-[5px] before:w-px before:bg-border sm:grid-cols-2 sm:before:hidden lg:grid-cols-4 lg:gap-6"
        >
          <motion.span
            aria-hidden="true"
            variants={trait}
            className="absolute inset-x-0 top-[5px] hidden h-px origin-left bg-border sm:block"
          />
          {PARCOURS.map(({ quand, source, acquis }, index) => {
            const enCours = index === PARCOURS.length - 1
            return (
              <motion.li key={source.fr} variants={fadeInUp} className="relative pl-8 sm:pl-0 sm:pt-9">
                <span aria-hidden="true" className="absolute left-0 top-1 grid size-[11px] place-items-center sm:top-0">
                  {enCours && <span className="absolute inset-0 rounded-full bg-accent/60 motion-safe:animate-ping" />}
                  <span className="relative size-[11px] rounded-full bg-accent ring-4 ring-background" />
                </span>
                <p className="font-mono text-xs tabular-nums text-accent-texte">{l(quand)}</p>
                <p className="mt-2 text-base font-semibold tracking-tight text-foreground text-balance md:text-lg">{l(acquis)}</p>
                <p className="mt-1.5 max-w-[32ch] text-sm/relaxed text-muted-foreground text-pretty">{l(source)}</p>
              </motion.li>
            )
          })}
        </motion.ol>
      </motion.div>

      <GitHubModal isOpen={modale === "github"} onClose={() => setModale(null)} />
    </section>
  )
}
