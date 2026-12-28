import { useState } from "react"
import { motion } from "framer-motion"
import { TechModal } from "@/components/ui/TechModal"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { fadeInUp, staggerContainer, VIEWPORT } from "@/lib/animations"
import { STRATES, type Tech } from "@/data/stack"
import { useLangue } from "@/lib/langue"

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
        src={tech.iconUrl || `/icons/marques/${tech.slug}.svg`}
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

/** Logos noirs d'origine : ils passent en blanc sur fond sombre. */
const MARQUES_SOMBRES = new Set(["nextdotjs", "rust"])

/** Classe d'une icône Simple Icons de marque sombre, à blanchir en thème sombre. */
const classeIcone = (tech: Tech) => (!tech.iconUrl && MARQUES_SOMBRES.has(tech.slug) ? "dark:brightness-0 dark:invert" : "")

export function StackSection() {
  const { t, l } = useLangue()
  const [techSelectionnee, setTechSelectionnee] = useState<Tech | null>(null)
  const [estModaleOuverte, setEstModaleOuverte] = useState(false)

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
          title={t("Ma stack", "My stack")}
          lead={t(
            "Ce que j'utilise pour construire mes projets et les faire tourner.",
            "What I use to build my projects and keep them running."
          )}
        />

        <ul>
          {STRATES.map((strate) => (
            <motion.li
              key={strate.id}
              variants={fadeInUp}
              className="grid gap-4 border-t border-border/60 py-6 md:grid-cols-[20rem_1fr] md:items-center md:gap-12"
            >
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{l(strate.title)}</h3>
                <p className="mt-1 text-sm/relaxed text-muted-foreground text-pretty">{l(strate.resume)}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {strate.techs.map((tech) => (
                  <li key={tech.name}>
                    <PuceTech tech={tech} onClic={gererClicTech} />
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </motion.div>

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
