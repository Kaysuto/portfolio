import { useState } from "react"
import { ProjectCards } from "@/components/ProjectCards"
import { GitHubModal } from "@/components/ui/GitHubModal"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { useLangue } from "@/lib/langue"

export function ProjectsSection() {
  const [afficherModale, setAfficherModale] = useState(false)
  const { t } = useLangue()

  return (
    <section id="projets" className="planche py-14 md:py-20">
      <SectionHeading
        title={t("Mes projets", "My projects")}
        lead={t(
          "Des sites, des apps, des bots et des outils open source, que je conçois, héberge et maintiens moi-même.",
          "Websites, apps, bots and open source tools that I design, host and maintain myself."
        )}
      />
      <ProjectCards />
      <p className="mt-8 text-lg">
        {t("Le reste de mon code est sur ", "The rest of my code is on ")}
        <button type="button" onClick={() => setAfficherModale(true)} className="lien font-bold">
          GitHub
        </button>
        .
      </p>

      <GitHubModal isOpen={afficherModale} onClose={() => setAfficherModale(false)} />
    </section>
  )
}
