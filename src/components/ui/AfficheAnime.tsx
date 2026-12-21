import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useReducedMotion } from "framer-motion"
import type { Anime } from "@/data/loisirs"
import { Button } from "@/components/ui/button"
import { useLangue } from "@/lib/langue"

/**
 * Une étagère d'affiches, comme des tomes rangés : on en tire un pour ouvrir
 * sa fiche. Elle défile au doigt, au pavé tactile, ou avec les flèches.
 */
export function RangeeAffiches({ titres, label, onClic }: { titres: Anime[]; label: string; onClic: (anime: Anime) => void }) {
  const { t } = useLangue()
  const reduit = useReducedMotion()
  const piste = useRef<HTMLUListElement>(null)
  const defiler = (sens: 1 | -1) => {
    const liste = piste.current
    if (!liste) return
    liste.scrollBy({ left: sens * liste.clientWidth * 0.8, behavior: reduit ? "auto" : "smooth" })
  }

  return (
    <div>
      {/* `pt-5` : la place du tome qu'on tire de l'étagère. */}
      <ul ref={piste} aria-label={label} className="flex snap-x gap-3 overflow-x-auto pt-5 [scrollbar-width:none]">
        {titres.map((anime) => (
          <li key={anime.idAnilist} className="w-36 shrink-0 snap-start md:w-44">
            <button
              type="button"
              onClick={() => onClic(anime)}
              aria-haspopup="dialog"
              className="group block w-full text-left -outline-offset-3"
            >
              <img
                src={anime.affiche}
                alt=""
                width={320}
                height={453}
                loading="lazy"
                decoding="async"
                className="aspect-[2/3] w-full border-[2.5px] border-b-0 border-foreground object-cover transition-transform duration-200 ease-out group-hover:-translate-y-3"
              />
              <span className="relative block min-h-18 border-t-[6px] border-foreground bg-background pr-2 pt-2 text-base/tight font-bold">{anime.nom}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <Button variant="outline" size="icon" onClick={() => defiler(-1)} aria-label={t("Affiches précédentes", "Previous posters")}>
          <ChevronLeft aria-hidden="true" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => defiler(1)} aria-label={t("Affiches suivantes", "Next posters")}>
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
