import { useState } from "react"
import { Navigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { EntetePage } from "@/components/ui/EntetePage"
import { projects, STATUTS, type Project } from "@/data/projects"
import { useSeo } from "@/hooks/useSeo"
import { useLangue } from "@/lib/langue"

const LISTE = "mt-3 list-disc space-y-2 pl-5 text-pretty marker:text-accent-texte"

/** Le retour vise la section Projets : la navbar consomme la cible une fois sur l'accueil. */
const viserProjets = () => sessionStorage.setItem("scrollToSection", "projets")

/** Une capture en grand ; les miniatures dessous la remplacent, sans animation : on les parcourt vite. */
function Galerie({ images }: { images: NonNullable<Project["galerie"]> }) {
  const { t, l } = useLangue()
  const [active, setActive] = useState(0)

  return (
    <>
      <img
        src={images[active].src}
        alt={l(images[active].alt)}
        decoding="async"
        className="aspect-[16/10] w-full border-[2.5px] border-foreground object-cover object-top"
      />
      {images.length > 1 && (
        <ul className="mt-2.5 grid grid-cols-3 gap-2.5 sm:grid-cols-6" aria-label={t("Captures", "Screenshots")}>
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={l(image.alt)}
                aria-current={index === active}
                className="block w-full border-2 border-foreground pb-1.5 hover:bg-foreground aria-[current=true]:bg-accent"
              >
                <img src={image.src} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {/* Légende visible ; le lecteur d'écran a déjà le texte alternatif. */}
      <p aria-hidden="true" className="mt-3 text-muted-foreground">
        {l(images[active].alt)}
      </p>
    </>
  )
}

function EtudeDeCas({ project }: { project: Project }) {
  const { t, l } = useLangue()
  const annee = new Date(project.created_at).getFullYear()
  const domaine = project.demo_url && new URL(project.demo_url).hostname.replace(/^www\./, "")

  useSeo({
    title: `${project.title} - Kimiya`,
    description: l(project.description),
    path: `/projets/${project.slug}`,
    image: project.image_url && `https://kaysuto.fr${project.image_url}`,
    type: "article",
  })

  return (
    <div className="planche pb-20 pt-12 md:pb-28 md:pt-28">
      <EntetePage titre={project.title} retour={{ libelle: t("Tous les projets", "All projects"), onClick: viserProjets }}>
        <p className="mt-6 max-w-[60ch] text-pretty text-xl/relaxed">{l(project.description)}</p>
      </EntetePage>

      <div className="mt-10 grid gap-x-14 gap-y-12 md:mt-14 lg:grid-cols-[1fr_24rem]">
        {project.image_url && (
          <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">
            <Galerie
              images={[{ src: project.image_url, alt: project.image_alt ?? { fr: project.title, en: project.title } }, ...(project.galerie ?? [])]}
            />
          </div>
        )}

        <div className="space-y-10">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
            <dt className="font-bold">{t("Projet", "Project")}</dt>
            <dd>{l(project.type)}</dd>
            <dt className="font-bold">{t("Statut", "Status")}</dt>
            <dd>{l(STATUTS[project.status])}</dd>
            <dt className="font-bold">{t("Année", "Year")}</dt>
            <dd>{annee}</dd>
            {project.plateformes && (
              <>
                <dt className="font-bold">{t("Plateformes", "Platforms")}</dt>
                <dd>{project.plateformes}</dd>
              </>
            )}
          </dl>

          {/* Le téléchargement se fait depuis la page du projet sur son propre site. */}
          <div className="flex flex-wrap items-center gap-4">
            {project.download_url && (
              <Button asChild>
                <a href={project.download_url} target="_blank" rel="noopener noreferrer">{t("Télécharger", "Download")}</a>
              </Button>
            )}
            {project.demo_url && (
              <Button asChild variant={project.download_url ? "outline" : "default"}>
                <a href={project.demo_url} target="_blank" rel="noopener noreferrer">{t(`Visiter ${domaine}`, `Visit ${domaine}`)}</a>
              </Button>
            )}
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="lien font-bold">
                {t("Voir le code", "View the code")}
              </a>
            )}
          </div>

          <section>
            <h2 className="text-2xl">{t("Ce que ça fait", "What it does")}</h2>
            <ul className={LISTE}>
              {project.points.map((point) => (
                <li key={point.fr}>{l(point)}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl">{t("Sous le capot", "Under the hood")}</h2>
            <p className="mt-3 font-bold">{project.tech_stack.join(", ")}</p>
            {project.capot && (
              <ul className={LISTE}>
                {project.capot.map((note) => (
                  <li key={note.fr}>{l(note)}</li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default function ProjetPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/" replace />
  return <EtudeDeCas key={project.slug} project={project} />
}
