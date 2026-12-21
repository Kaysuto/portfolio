import { useRef, type FocusEvent, type PointerEvent } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion"
import type { Anime } from "@/data/loisirs"
import { useLangue } from "@/lib/langue"

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

/** Inclinaison maximale de l'affiche sous le pointeur, en degrés. */
const INCLINAISON = 12

/** Rotation de chaque affiche dans l'éventail, en degrés : le motif se répète toutes les quatre. */
const EVENTAIL = [-3, 2, -2, 3]

/**
 * Entrée d'une affiche : elle se dévoile de bas en haut pendant que l'image,
 * un peu zoomée, se pose. Sous « réduire les animations », un simple fondu.
 */
const entree = (reduit: boolean | null): Variants =>
  reduit
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: 24, clipPath: "inset(100% -20% -20% -20%)" },
        // Marges négatives une fois dévoilée : le masque ne rogne ni le soulèvement, ni l'inclinaison, ni l'ombre du survol.
        visible: { opacity: 1, y: 0, clipPath: "inset(-20% -20% -20% -20%)", transition: { duration: 0.7, ease: EASE_OUT } },
      }

const pose = (reduit: boolean | null): Variants =>
  reduit ? {} : { hidden: { scale: 1.15 }, visible: { scale: 1, transition: { duration: 1.2, ease: EASE_OUT } } }

const cascade: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

/**
 * Affiche cliquable. À la souris, elle s'incline vers le pointeur sur un
 * ressort et un reflet suit le curseur ; au doigt, elle reste à plat et son
 * titre est affiché d'office, puisqu'aucun survol ne viendrait le révéler.
 */
function AfficheAnime({ anime, index, onClic }: { anime: Anime; index: number; onClic: (anime: Anime) => void }) {
  const reduit = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const ressort = { stiffness: 100, damping: 10 }
  const rotateY = useSpring(useTransform(px, [0, 1], [-INCLINAISON, INCLINAISON]), ressort)
  const rotateX = useSpring(useTransform(py, [0, 1], [INCLINAISON, -INCLINAISON]), ressort)
  const refletX = useTransform(px, (v) => `${v * 100}%`)
  const refletY = useTransform(py, (v) => `${v * 100}%`)
  const reflet = useMotionTemplate`radial-gradient(circle at ${refletX} ${refletY}, rgb(255 255 255 / 0.28), transparent 55%)`

  const suivre = (e: PointerEvent<HTMLButtonElement>) => {
    if (reduit || e.pointerType !== "mouse") return
    const cadre = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - cadre.left) / cadre.width)
    py.set((e.clientY - cadre.top) / cadre.height)
  }
  // Affiche à moitié cachée au bord de la bande : elle défile pour se montrer en entier.
  const montrer = (e: PointerEvent<HTMLButtonElement> | FocusEvent<HTMLButtonElement>) =>
    e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduit ? "auto" : "smooth" })
  const relacher = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    // Posée de biais dans l'éventail, elle se redresse et passe devant ses voisines au survol ou au focus.
    <motion.li
      variants={entree(reduit)}
      style={{ rotate: `${EVENTAIL[index % EVENTAIL.length]}deg` }}
      className="relative -ml-4 w-32 shrink-0 snap-start transition-[rotate] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [perspective:800px] first:ml-0 hover:z-10 hover:!rotate-0 focus-within:z-10 focus-within:!rotate-0 sm:w-36"
    >
      <motion.button
        type="button"
        onClick={() => onClic(anime)}
        onPointerMove={suivre}
        onPointerEnter={montrer}
        onFocus={montrer}
        onPointerLeave={relacher}
        style={{ rotateX, rotateY }}
        whileHover={reduit ? undefined : { y: -6 }}
        whileTap={{ scale: 0.97 }}
        className="group relative block aspect-[2/3] w-full overflow-hidden rounded-lg bg-muted shadow-md ring-1 ring-foreground/10 transition-shadow duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <motion.img
          variants={pose(reduit)}
          src={anime.affiche}
          alt={anime.nom}
          width={320}
          height={453}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
        {/* Reflet qui suit la souris ; invisible au doigt. */}
        <motion.span
          aria-hidden="true"
          style={{ background: reflet }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent px-2 pb-2 pt-8 text-left text-xs font-medium leading-tight text-white transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          {anime.nom}
        </span>
      </motion.button>
    </motion.li>
  )
}

/**
 * Éventail d'affiches qui défile de gauche à droite : au doigt, au pavé
 * tactile, ou avec les flèches. La cascade d'entrée se déclenche quand la
 * rangée entre elle-même à l'écran, pas avec la section.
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
  const fleche =
    "grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-[color,border-color,scale] duration-150 hover:border-accent/50 hover:text-foreground active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

  return (
    <div>
      <motion.ul
        ref={piste}
        aria-label={label}
        variants={cascade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="-mx-2 flex snap-x snap-proximity scroll-px-8 overflow-x-auto px-6 py-10 [mask-image:linear-gradient(90deg,transparent,#000_1.5rem,#000_calc(100%-1.5rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {titres.map((anime, index) => (
          <AfficheAnime key={anime.idAnilist} anime={anime} index={index} onClic={onClic} />
        ))}
      </motion.ul>
      <div className="mt-1 flex justify-end gap-2">
        <button type="button" onClick={() => defiler(-1)} aria-label={t("Affiches précédentes", "Previous posters")} className={fleche}>
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => defiler(1)} aria-label={t("Affiches suivantes", "Next posters")} className={fleche}>
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
