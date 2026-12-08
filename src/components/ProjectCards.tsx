import { ArrowRight, ArrowUpRight, Rocket } from "lucide-react"
import { Link } from "react-router-dom"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { projects, STATUTS, type Project } from "@/data/projects"
import { useLangue } from "@/lib/langue"
import { EASE_OUT, fadeInUp, staggerContainer, VIEWPORT } from "@/lib/animations"
import { preloadRoute } from "@/routes/lazyRoutes"
import { cn } from "@/lib/utils"

/** La capture se découvre de haut en bas, un peu après l'arrivée de sa carte. */
const volet: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.8, ease: EASE_OUT, delay: 0.15 },
  },
}

/** Toute la carte est cliquable : le pseudo-élément du lien principal la recouvre. */
const LIEN_PRINCIPAL =
  "outline-none after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"

const prechargerPage = () => preloadRoute("/projets")

function Capture({ project, className }: { project: Project; className?: string }) {
  const mouvementReduit = useReducedMotion()
  const { l } = useLangue()

  return (
    <motion.div variants={mouvementReduit ? undefined : volet} className={cn("overflow-hidden bg-muted", className)}>
      {project.image_url ? (
        <img
          src={project.image_url}
          alt={project.image_alt ? l(project.image_alt) : project.title}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-[scale] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover/carte:scale-105"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <Rocket size={56} className="text-accent-texte/20" aria-hidden="true" />
        </div>
      )}
    </motion.div>
  )
}

function CartePhare({ project }: { project: Project }) {
  const { t, l } = useLangue()

  return (
    <motion.article
      variants={fadeInUp}
      onPointerEnter={prechargerPage}
      className="group/carte relative flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 transition-shadow duration-300 hover:ring-foreground/20"
    >
      <Capture project={project} className="aspect-[5/2]" />

      <div className="flex min-h-0 flex-1 flex-col p-5 lg:p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {t("Projet phare", "Featured project")} · {l(project.type)}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-foreground lg:text-2xl">
          <Link to={`/projets/${project.slug}`} onFocus={prechargerPage} className={LIEN_PRINCIPAL}>
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm/relaxed text-muted-foreground text-pretty">{l(project.description)}</p>

        <ul className="mt-3 flex flex-wrap gap-1.5 text-xs">
          <li className="flex items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {l(STATUTS[project.status])}
          </li>
          {project.plateformes && <li className="rounded-full border border-border px-2 py-0.5 text-foreground">{project.plateformes}</li>}
        </ul>
        <ul className="mt-1.5 flex flex-wrap gap-1">
          {project.tech_stack.map((tech) => (
            <li key={tech} className="rounded-md border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[11px] text-foreground">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <span className="font-mono text-xs text-muted-foreground">{new Date(project.created_at).getFullYear()}</span>
          <span aria-hidden="true" className="flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background">
            {t("Lire l'étude de cas", "Read the case study")}
            <ArrowRight className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/carte:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

/**
 * Au survol de la grille, la carte visée reste nette et les autres s'effacent :
 * le regard suit la souris. Les variantes `hover` de Tailwind 4 ne jouent
 * qu'avec une vraie souris, donc rien ne reste estompé après un toucher.
 */
function CarteProjet({ project }: { project: Project }) {
  const { t, l } = useLangue()

  // L'entrée animée vit sur l'enveloppe : son opacité en ligne écraserait l'estompage de la carte.
  return (
    <motion.div variants={fadeInUp}>
      <article
        onPointerEnter={prechargerPage}
        className="group/carte relative flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 transition-[opacity,box-shadow] duration-300 group-hover/grille:opacity-50 hover:opacity-100! hover:ring-foreground/25 has-focus-visible:opacity-100!"
      >
        <Capture project={project} className="aspect-[2/1]" />
        <div className="flex items-start justify-between gap-2 px-3 py-2.5">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold tracking-tight text-foreground">
              <Link to={`/projets/${project.slug}`} onFocus={prechargerPage} className={LIEN_PRINCIPAL}>
                {project.title}
                <span className="sr-only">{t(" : voir l'étude de cas", ": view the case study")}</span>
              </Link>
            </h3>
            <p className="truncate text-xs text-muted-foreground">{l(project.accroche)}</p>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-[translate,color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/carte:-translate-y-0.5 group-hover/carte:translate-x-0.5 group-hover/carte:text-foreground"
          />
        </div>
      </article>
    </motion.div>
  )
}

export function ProjectCards() {
  const phares = projects.filter((project) => project.phare)
  const autres = projects.filter((project) => !project.phare)

  return (
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
      <div className="grid gap-3 md:grid-cols-2">
        {phares.map((project) => (
          <CartePhare key={project.slug} project={project} />
        ))}
      </div>
      <div className="group/grille mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {autres.map((project) => (
          <CarteProjet key={project.slug} project={project} />
        ))}
      </div>
    </motion.div>
  )
}
