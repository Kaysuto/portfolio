import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { GithubLogo as Github } from "@phosphor-icons/react"
import { useState } from "react"
import { motion, type Variants } from "framer-motion"
import { Link, Navigate, useParams } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { projects, STATUTS, type Project } from "@/data/projects"
import { useSeo } from "@/hooks/useSeo"
import { EASE_OUT } from "@/lib/animations"
import { useLangue } from "@/lib/langue"

const cascade: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }
const montee: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
}

const ETIQUETTE = "font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
const BLOC = "rounded-xl border border-border bg-card p-5"

/** Le retour vise la section Projets : la navbar consomme la cible une fois sur l'accueil. */
const viserProjets = () => sessionStorage.setItem("scrollToSection", "projets")

function Puce({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm/relaxed text-foreground">
      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
      {children}
    </li>
  )
}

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
        className="aspect-[16/10] w-full rounded-xl object-cover object-top ring-1 ring-foreground/10"
      />
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-6 gap-2" aria-label={t("Captures", "Screenshots")}>
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={l(image.alt)}
                aria-current={index === active}
                className="block w-full overflow-hidden rounded-md ring-1 ring-foreground/10 transition-[opacity,box-shadow] duration-200 opacity-50 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-accent"
              >
                <img src={image.src} alt="" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {/* Légende visible ; le lecteur d'écran a déjà le texte alternatif. */}
      <p aria-hidden="true" className="mt-2 text-xs text-muted-foreground">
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
    <motion.div
      className="mx-auto grid max-w-6xl gap-x-10 gap-y-6 px-6 pt-28 pb-24 md:pt-32 lg:grid-cols-[1fr_22rem] lg:px-12"
      variants={cascade}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={montee} className="lg:col-span-2">
        <Button asChild variant="ghost" className="-ml-3 text-muted-foreground hover:text-accent-texte">
          <Link to="/" onClick={viserProjets}>
            <ArrowLeft />
            {t("Tous les projets", "All projects")}
          </Link>
        </Button>
      </motion.div>

      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <motion.header variants={montee}>
          <p className={ETIQUETTE}>
            {l(project.type)} · {annee}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-[60ch] text-base/relaxed text-foreground text-pretty">{l(project.description)}</p>
        </motion.header>

        {project.image_url && (
          <motion.div variants={montee} className="mt-8">
            <Galerie
              images={[{ src: project.image_url, alt: project.image_alt ?? { fr: project.title, en: project.title } }, ...(project.galerie ?? [])]}
            />
          </motion.div>
        )}
      </div>

      <aside className="flex flex-col gap-3">
        <motion.dl variants={montee} className={`${BLOC} grid grid-cols-2 gap-x-4 gap-y-3`}>
          <div>
            <dt className={ETIQUETTE}>{t("Statut", "Status")}</dt>
            <dd className="mt-1 text-sm text-foreground">{l(STATUTS[project.status])}</dd>
          </div>
          <div>
            <dt className={ETIQUETTE}>{t("Année", "Year")}</dt>
            <dd className="mt-1 text-sm text-foreground">{annee}</dd>
          </div>
          {project.plateformes && (
            <div className="col-span-2">
              <dt className={ETIQUETTE}>{t("Plateformes", "Platforms")}</dt>
              <dd className="mt-1 text-sm text-foreground">{project.plateformes}</dd>
            </div>
          )}
        </motion.dl>

        <motion.section variants={montee} className={BLOC}>
          <h2 className={ETIQUETTE}>{t("Ce que ça fait", "What it does")}</h2>
          <ul className="mt-3 space-y-2">
            {project.points.map((point) => (
              <Puce key={point.fr}>{l(point)}</Puce>
            ))}
          </ul>
        </motion.section>

        <motion.section variants={montee} className={BLOC}>
          <h2 className={ETIQUETTE}>{t("Sous le capot", "Under the hood")}</h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.tech_stack.map((tech) => (
              <li key={tech} className="rounded-md border border-border bg-muted/50 px-2 py-1 font-mono text-xs text-foreground">
                {tech}
              </li>
            ))}
          </ul>
          {project.capot && (
            <ul className="mt-4 space-y-2">
              {project.capot.map((note) => (
                <Puce key={note.fr}>{l(note)}</Puce>
              ))}
            </ul>
          )}
        </motion.section>

        {/* Le téléchargement se fait depuis la page du projet sur son propre site. */}
        <motion.div variants={montee} className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col lg:grid-flow-row xl:grid-flow-col">
          {project.download_url && (
            <Button asChild className="h-10">
              <a href={project.download_url} target="_blank" rel="noopener noreferrer">
                {t("Télécharger", "Download")}
                <ArrowUpRight />
              </a>
            </Button>
          )}
          {project.demo_url && (
            <Button asChild className="h-10">
              <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                {t(`Visiter ${domaine}`, `Visit ${domaine}`)}
                <ArrowUpRight />
              </a>
            </Button>
          )}
          {project.github_url && (
            <Button asChild variant="outline" className="h-10">
              <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" />
                {t("Voir le code", "View the code")}
              </a>
            </Button>
          )}
        </motion.div>
      </aside>
    </motion.div>
  )
}

export default function ProjetPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/" replace />
  return <EtudeDeCas key={project.slug} project={project} />
}
