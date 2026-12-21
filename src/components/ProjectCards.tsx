import type { CSSProperties } from "react"
import { Link } from "react-router-dom"
import { projects, STATUTS, type Project } from "@/data/projects"
import { useLangue } from "@/lib/langue"
import { preloadRoute } from "@/routes/lazyRoutes"
import { cn } from "@/lib/utils"

const prechargerPage = () => preloadRoute("/projets")

/**
 * La planche : deux cases par bande, séparées par une gouttière en biais dont
 * la pente s'inverse d'une bande à l'autre. `--b` est la largeur du biais ; la
 * case de droite remonte dessus pour que la gouttière garde la même épaisseur.
 */
const BANDES = [
  { colonnes: "md:grid-cols-[58fr_42fr]", hauteur: "md:h-[30rem]", penche: "\\" },
  { colonnes: "md:grid-cols-[43fr_57fr]", hauteur: "md:h-[23rem]", penche: "/" },
  { colonnes: "md:grid-cols-[55fr_45fr]", hauteur: "md:h-[23rem]", penche: "\\" },
] as const

const FORMES = {
  "/": {
    gauche: "polygon(0 0, 100% 0, calc(100% - var(--b)) 100%, 0 100%)",
    droite: "polygon(var(--b) 0, 100% 0, 100% 100%, 0 100%)",
  },
  "\\": {
    gauche: "polygon(0 0, calc(100% - var(--b)) 0, 100% 100%, 0 100%)",
    droite: "polygon(0 0, 100% 0, 100% 100%, var(--b) 100%)",
  },
}

function CaseProjet({ project, forme, aDroite }: { project: Project; forme: string; aDroite: boolean }) {
  const { t, l } = useLangue()

  return (
    <article
      onPointerEnter={prechargerPage}
      style={{ "--forme-md": forme } as CSSProperties}
      className={cn(
        "case group/case aspect-[4/3] sm:aspect-[16/9] md:aspect-auto md:h-full md:[--forme:var(--forme-md)]",
        aDroite && "md:-ml-[calc(var(--b)-0.75rem)]"
      )}
    >
      <div className="case-interieur">
        {project.image_url && (
          <img
            src={project.image_url}
            alt={project.image_alt ? l(project.image_alt) : project.title}
            loading="lazy"
            decoding="async"
            className={cn(
              "size-full object-cover transition-[scale] duration-500 ease-out motion-safe:group-hover/case:scale-[1.04]",
              aDroite ? "object-left-top" : "object-top"
            )}
          />
        )}
      </div>

      <div
        className={cn(
          "recitatif papier absolute bottom-4 max-w-[min(26rem,calc(100%-2rem))] px-4 py-3 transition-colors duration-150 group-hover/case:bg-accent group-has-focus-visible/case:bg-accent",
          aDroite ? "right-4 left-4 md:left-auto" : "left-4 right-4 md:right-auto"
        )}
      >
        <h3 className="font-display text-xl md:text-2xl">
          {/* Toute la case est cliquable : le pseudo-élément du lien la recouvre. */}
          <Link to={`/projets/${project.slug}`} onFocus={prechargerPage} className="outline-none after:absolute after:-inset-[50rem]">
            {project.title}
            <span className="sr-only">{t(" : voir l'étude de cas", ": view the case study")}</span>
          </Link>
        </h3>
        <p className="mt-1 text-base/snug font-medium">
          {l(project.accroche)}, {l(STATUTS[project.status]).toLowerCase()}
        </p>
        {project.phare && <p className="mt-2 hidden text-base/snug text-pretty lg:line-clamp-3 lg:block">{l(project.description)}</p>}
      </div>
    </article>
  )
}

export function ProjectCards() {
  return (
    <div className="grid gap-3 [--b:clamp(2.5rem,6vw,5rem)]">
      {BANDES.map(({ colonnes, hauteur, penche }, bande) => (
        <div key={bande} className={cn("grid gap-3 md:gap-0", colonnes, hauteur)}>
          {projects.slice(bande * 2, bande * 2 + 2).map((project, cote) => (
            <CaseProjet key={project.slug} project={project} aDroite={cote === 1} forme={FORMES[penche][cote ? "droite" : "gauche"]} />
          ))}
        </div>
      ))}
    </div>
  )
}
