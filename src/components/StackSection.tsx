import { useState } from "react"
import { TechModal } from "@/components/ui/TechModal"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { STRATES, type Tech } from "@/data/stack"
import { useLangue } from "@/lib/langue"
import { cn } from "@/lib/utils"

/** Nombre de technologies principales, en tête de chaque strate dans les données. */
const PRINCIPALES = 5

/** Le ton descend avec la profondeur : ce qu'on touche est clair, ce qui tourne sans témoin est dans le noir. */
const TONS = ["bg-card", "bg-secondary", "nuit bg-[#150e18]!"]

/**
 * La stack en coupe, du front au serveur : trois bandes empilées, toutes les
 * technologies visibles. Chacune ouvre la modale qui rappelle son site.
 */
export function StackSection() {
  const { t, l } = useLangue()
  const [tech, setTech] = useState<Tech | null>(null)
  const [ouverte, setOuverte] = useState(false)

  return (
    <section id="stack" className="py-14 md:py-20">
      <div className="planche">
        <SectionHeading
          title={t("Ma stack", "My stack")}
          lead={t(
            "Ce que j'utilise pour construire mes projets et les faire tourner, du front au serveur.",
            "What I use to build my projects and keep them running, from front end to server."
          )}
        />
      </div>

      <ol className="border-y-[2.5px] border-foreground">
        {STRATES.map((strate, rang) => (
          <li key={strate.id} className={cn("border-foreground not-first:border-t-[2.5px]", TONS[rang])}>
            <div className="planche grid gap-x-12 gap-y-6 py-10 md:grid-cols-[19rem_1fr] md:py-14">
              <div>
                <h3 className="font-display text-2xl md:text-[1.75rem]">{l(strate.title)}</h3>
                <p className="mt-3 max-w-[42ch] text-base/relaxed text-muted-foreground text-pretty">{l(strate.resume)}</p>
              </div>
              <ul className="flex flex-wrap content-start items-baseline gap-x-6 gap-y-2 md:gap-x-8">
                {strate.techs.map((element, index) => (
                  <li key={element.name}>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => {
                        setTech(element)
                        setOuverte(true)
                      }}
                      className={cn(
                        "-mx-1.5 px-1.5 py-1 transition-colors duration-100 hover:bg-accent hover:text-accent-foreground",
                        index < PRINCIPALES ? "text-xl font-bold md:text-2xl" : "text-lg font-medium text-muted-foreground"
                      )}
                    >
                      {element.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <TechModal isOpen={ouverte} onClose={() => setOuverte(false)} techName={tech?.name ?? ""} techUrl={tech?.url ?? ""} />
    </section>
  )
}
