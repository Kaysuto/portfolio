import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Bulle } from "@/components/ui/Bulle"
import { projects } from "@/data/projects"
import { EASE_OUT } from "@/lib/animations"
import { useLangue, type Bilingue, type Langue } from "@/lib/langue"
import { cn } from "@/lib/utils"

/** Ce que je fais, en actions concrètes. Toutes se lisent après « Je » ou « J' » (« I » en anglais) ; 30 caractères au plus pour tenir sur une ligne. */
const TEXTES_ANIMES: Bilingue[] = [
  { fr: "construis des sites de A à Z", en: "build websites end to end" },
  { fr: "adapte l'outil à l'appareil", en: "pick the right tool per device" },
  { fr: "code pour chaque plateforme", en: "build for every platform" },
  { fr: "code des apps", en: "build apps" },
  { fr: "monte des serveurs", en: "set up servers" },
  { fr: "sécurise des serveurs", en: "secure servers" },
  { fr: "auto-héberge mes services", en: "self-host my services" },
  { fr: "automatise, même pour d'autres", en: "automate, for others too" },
  { fr: "automatise mes releases", en: "automate my releases" },
  { fr: "intègre des paiements Stripe", en: "integrate Stripe payments" },
  { fr: "développe des bots Discord", en: "build Discord bots" },
  { fr: "conçois des bases de données", en: "design databases" },
  { fr: "déploie derrière Cloudflare", en: "deploy behind Cloudflare" },
  { fr: "écris des Workers Cloudflare", en: "write Cloudflare Workers" },
  { fr: "publie de l'open source", en: "ship open source" },
  { fr: "dépanne postes et réseaux", en: "fix computers and networks" },
  { fr: "branche des objets connectés", en: "wire up IoT devices" },
  { fr: "fais d'une idée un produit", en: "turn ideas into products" },
]

/** Le projet mis en avant : le premier de la liste, celui qui ouvre la section Projets. */
const PROJET_PHARE = projects[0]

/** L'heure à Paris, rafraîchie chaque minute : le site dit où j'en suis de ma journée. */
const FORMAT_HEURE = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Europe/Paris",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
})
const OPTIONS_DATE: Intl.DateTimeFormatOptions = { timeZone: "Europe/Paris", weekday: "long", day: "numeric", month: "long" }
const FORMAT_DATE: Record<Langue, Intl.DateTimeFormat> = {
  fr: new Intl.DateTimeFormat("fr-FR", OPTIONS_DATE),
  en: new Intl.DateTimeFormat("en-GB", OPTIONS_DATE),
}

/** Le récitatif de la première case : la date, l'heure et le lieu, comme au début d'un chapitre. */
function Recitatif({ className }: { className?: string }) {
  const { langue } = useLangue()
  const [maintenant, setMaintenant] = useState(() => new Date())
  useEffect(() => {
    const minuteur = setInterval(() => setMaintenant(new Date()), 1000)
    return () => clearInterval(minuteur)
  }, [])

  return (
    <p className={cn("recitatif papier text-sm font-medium first-letter:uppercase md:text-base", className)}>
      {FORMAT_DATE[langue].format(maintenant)}, <span className="tabular-nums">{FORMAT_HEURE.format(maintenant)}</span>, France.
    </p>
  )
}

/** Bonjour ou bonsoir selon l'heure du visiteur, pas celle de Paris : c'est lui qu'on accueille. */
function salutation(): Bilingue {
  const heure = new Date().getHours()
  return heure >= 5 && heure < 18 ? { fr: "Bonjour", en: "Hello" } : { fr: "Bonsoir", en: "Good evening" }
}

/**
 * Ce que dit le personnage : il accueille, puis raconte ce qu'il fait, une
 * phrase à la fois. À monter avec `key={langue}` : changer de langue repart de
 * la première.
 */
function Paroles({ className, classeQueue }: { className?: string; classeQueue?: string }) {
  const { t, l } = useLangue()
  const [bonjour] = useState(salutation)
  const [index, setIndex] = useState(0)
  const mouvementReduit = useReducedMotion()
  const action = l(TEXTES_ANIMES[index])
  // Élision : « J'intègre », pas « Je intègre ».
  const phrase = l({ fr: /^[aeiouéèêàâîôû]/i.test(action) ? `J'${action}.` : `Je ${action}.`, en: `I ${action}.` })

  useEffect(() => {
    if (mouvementReduit) return
    const minuteur = setInterval(() => setIndex((precedent) => (precedent + 1) % TEXTES_ANIMES.length), 3200)
    return () => clearInterval(minuteur)
  }, [mouvementReduit])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT, delay: 1.3 }}
      className={cn("absolute z-10 w-60 text-center leading-snug", className)}
    >
      {/* Sur un téléphone court, elle recouvrirait le prénom : seule la seconde bulle reste. */}
      <Bulle className="mr-6 rounded-[50%] px-6 py-4 text-sm max-md:[@media(max-height:44rem)]:hidden md:px-7 md:py-5 md:text-base">
        {l(bonjour)}{t(" ! Bienvenue sur mon portfolio.", "! Welcome to my portfolio.")}
      </Bulle>
      <Bulle queue="bas-gauche" classeQueue={classeQueue} className="-mt-2 ml-4 grid h-22 place-items-center rounded-[50%] px-6 text-base font-bold md:h-24 md:text-lg/snug">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phrase}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="text-balance"
          >
            {phrase}
          </motion.span>
        </AnimatePresence>
      </Bulle>
    </motion.div>
  )
}

type Etoile = { x: number; y: number; taille: number; duree: string; delai: string }

/**
 * Les deux cadrages de la scène. Repères en % de l'image : lueur de la
 * lanterne (centre et largeur), étoile filante (point de départ), étoiles.
 * - « carte » : image verticale 1080×1920, sur mobile.
 * - « fond » : image large 2400×1350, sur grand écran, le personnage à
 *   droite.
 */
const CADRAGES: Record<"carte" | "fond", { prefixe: string; format: string; lanterne: { x: number; y: number; largeur: number }; filante: { x: number; y: number }; etoiles: Etoile[] }> = {
  carte: {
    prefixe: "",
    format: "aspect-[9/16] left-1/2 -translate-x-1/2",
    lanterne: { x: 58.1, y: 66.3, largeur: 14 },
    filante: { x: 68, y: 17 },
    etoiles: [
      { x: 14, y: 9, taille: 2, duree: "3.2s", delai: "0s" },
      { x: 31, y: 21, taille: 1.5, duree: "4.1s", delai: "1.2s" },
      { x: 47, y: 6, taille: 2, duree: "3.6s", delai: "2.1s" },
      { x: 63, y: 14, taille: 1.5, duree: "4.8s", delai: "0.6s" },
      { x: 78, y: 8, taille: 2.5, duree: "3.9s", delai: "1.8s" },
      { x: 86, y: 27, taille: 1.5, duree: "4.4s", delai: "2.7s" },
      { x: 22, y: 36, taille: 1.5, duree: "5s", delai: "0.9s" },
      { x: 55, y: 33, taille: 2, duree: "3.4s", delai: "3.1s" },
      { x: 71, y: 42, taille: 1.5, duree: "4.6s", delai: "1.5s" },
      { x: 9, y: 48, taille: 1.5, duree: "3.8s", delai: "2.4s" },
    ],
  },
  fond: {
    prefixe: "fond-",
    // Le cadre est calé à 62 % plutôt qu'au centre : sur les écrans moins larges
    // que le 16:9, c'est surtout la gauche qui est rognée, et le personnage
    // reste à l'écran au lieu de sortir par la droite.
    format: "aspect-video left-[62%] -translate-x-[62%]",
    lanterne: { x: 70.5, y: 52.4, largeur: 5.5 },
    filante: { x: 90, y: 14 },
    etoiles: [
      { x: 6, y: 16, taille: 2, duree: "3.2s", delai: "0s" },
      { x: 18, y: 22, taille: 1.5, duree: "4.1s", delai: "1.2s" },
      { x: 33, y: 14, taille: 2, duree: "3.6s", delai: "2.1s" },
      { x: 47, y: 15, taille: 1.5, duree: "4.8s", delai: "0.6s" },
      { x: 61, y: 17, taille: 2.5, duree: "3.9s", delai: "1.8s" },
      { x: 69, y: 27, taille: 1.5, duree: "4.4s", delai: "2.7s" },
      { x: 78, y: 14, taille: 2, duree: "5s", delai: "0.9s" },
      { x: 86, y: 31, taille: 1.5, duree: "3.4s", delai: "3.1s" },
      { x: 93, y: 19, taille: 2, duree: "4.6s", delai: "1.5s" },
      { x: 56, y: 38, taille: 1.5, duree: "3.8s", delai: "2.4s" },
      { x: 25, y: 41, taille: 1.5, duree: "4.2s", delai: "3.4s" },
    ],
  },
}

/** Un plan de la scène, dans ses deux thèmes : on passe de l'un à l'autre en fondu au changement de thème. En `lazy`, le cadrage masqué (mobile ou grand écran) n'est pas téléchargé. */
function Plan({ src }: { src: string }) {
  return (
    <>
      <img src={`${src}-clair.webp`} alt="" loading="lazy" className="absolute inset-0 size-full transition-opacity duration-500 dark:opacity-0" />
      <img src={`${src}-sombre.webp`} alt="" loading="lazy" className="absolute inset-0 size-full opacity-0 transition-opacity duration-500 dark:opacity-100" />
    </>
  )
}

type Mouvement = { x: MotionValue<number>; y: MotionValue<number>; defilement: MotionValue<string> }

/**
 * Cadre au format de l'image, agrandi pour couvrir toute la case : les repères
 * en % restent justes. À l'arrivée, il se dévoile en cercle depuis la flamme de
 * la lanterne.
 */
function Cadre({ cadrage, mouvement, children, className }: { cadrage: keyof typeof CADRAGES; mouvement: Mouvement; children: ReactNode; className?: string }) {
  const { format, lanterne } = CADRAGES[cadrage]
  const mouvementReduit = useReducedMotion()
  return (
    <motion.div
      initial={mouvementReduit ? false : { clipPath: `circle(0% at ${lanterne.x}% ${lanterne.y}%)` }}
      animate={{ clipPath: `circle(150% at ${lanterne.x}% ${lanterne.y}%)` }}
      transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
      className={cn("absolute top-1/2 min-h-full min-w-full -translate-y-1/2", format, className)}
    >
      <motion.div className="absolute inset-0" style={{ y: mouvement.defilement }}>
        <motion.div className="absolute inset-0 scale-[1.04]" style={{ x: mouvement.x, y: mouvement.y }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** Le ciel et les collines ; la nuit, des étoiles et parfois une étoile filante. */
function Ciel({ cadrage, mouvement, className }: { cadrage: keyof typeof CADRAGES; mouvement: Mouvement; className?: string }) {
  const { prefixe, filante, etoiles } = CADRAGES[cadrage]
  return (
    <Cadre cadrage={cadrage} mouvement={mouvement} className={className}>
      <Plan src={`/personnage/lanterne/${prefixe}ciel`} />
      <div aria-hidden="true" className="absolute inset-0 hidden dark:block">
        {etoiles.map((etoile, index) => (
          <span
            key={index}
            className="etoile absolute rounded-full bg-[#f6e9e2]"
            style={{
              left: `${etoile.x}%`,
              top: `${etoile.y}%`,
              width: etoile.taille,
              height: etoile.taille,
              animationDuration: etoile.duree,
              animationDelay: etoile.delai,
            }}
          />
        ))}
        <span
          className="etoile-filante absolute h-px w-16 bg-linear-to-r from-transparent to-[#f6e9e2]"
          style={{ left: `${filante.x}%`, top: `${filante.y}%` }}
        />
      </div>
    </Cadre>
  )
}

/** La falaise, le personnage et sa lanterne, qui passent devant le titre. */
function PremierPlan({ cadrage, mouvement, children, className }: { cadrage: keyof typeof CADRAGES; mouvement: Mouvement; children: ReactNode; className?: string }) {
  const { prefixe, lanterne } = CADRAGES[cadrage]
  const { t } = useLangue()
  return (
    <Cadre cadrage={cadrage} mouvement={mouvement} className={className}>
      <div
        role="img"
        aria-label={t(
          "Kimiya, mon personnage, assis au bord d'une falaise à côté d'une lanterne",
          "Kimiya, my character, sitting on the edge of a cliff next to a lantern"
        )}
        className="absolute inset-0"
      >
        <Plan src={`/personnage/lanterne/${prefixe}premier-plan`} />
        {/* Lueur de la lanterne, centrée sur sa flamme, plus discrète de jour. */}
        <span
          aria-hidden="true"
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 opacity-50 mix-blend-screen dark:opacity-100"
          style={{ left: `${lanterne.x}%`, top: `${lanterne.y}%`, width: `${lanterne.largeur}%` }}
        >
          <span className="lanterne-lueur absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,196,120,0.55),rgba(255,170,90,0.18)_40%,transparent_70%)]" />
        </span>
      </div>
      {children}
    </Cadre>
  )
}

/** Bas de la première case, taillé en biais : il ouvre la page suivante. */
const BIAIS = { "--forme": "polygon(0 0, 100% 0, 100% calc(100% - clamp(1.75rem, 5vw, 4.5rem)), 0 100%)" }

/**
 * La première case de la planche : la scène entière, le titre posé sur
 * l'horizon, entre le ciel et la falaise, et le personnage qui parle.
 */
export function HeroSection() {
  const { langue, t } = useLangue()
  const ref = useRef<HTMLElement>(null)
  const mouvementReduit = useReducedMotion()

  const curseurX = useSpring(0, { stiffness: 50, damping: 20 })
  const curseurY = useSpring(0, { stiffness: 50, damping: 20 })
  // Au défilement, le ciel descend plus vite que la falaise : il paraît plus loin.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const ciel: Mouvement = {
    x: useTransform(curseurX, (v) => v * -4),
    y: useTransform(curseurY, (v) => v * -3),
    defilement: useTransform(scrollYProgress, [0, 1], ["0%", mouvementReduit ? "0%" : "18%"]),
  }
  const falaise: Mouvement = {
    x: useTransform(curseurX, (v) => v * 10),
    y: useTransform(curseurY, (v) => v * 6),
    defilement: useTransform(scrollYProgress, [0, 1], ["0%", mouvementReduit ? "0%" : "6%"]),
  }

  // Position du curseur dans la fenêtre, ramenée entre -1 et 1.
  useEffect(() => {
    if (mouvementReduit || !window.matchMedia("(pointer: fine)").matches) return
    const suivre = (evenement: globalThis.PointerEvent) => {
      curseurX.set((evenement.clientX / window.innerWidth) * 2 - 1)
      curseurY.set((evenement.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener("pointermove", suivre, { passive: true })
    return () => window.removeEventListener("pointermove", suivre)
  }, [mouvementReduit, curseurX, curseurY])

  return (
    <section ref={ref} id="accueil" className="relative md:pt-14">
      <div className="case h-[min(76svh,38rem)] md:h-[calc(100svh-5.5rem)] md:max-h-[60rem] md:min-h-[38rem]" style={BIAIS as CSSProperties}>
        <div className="case-interieur inset-[0_0_3px_0]">
          <Ciel cadrage="carte" mouvement={ciel} className="md:hidden" />
          <Ciel cadrage="fond" mouvement={ciel} className="hidden md:block" />

          <h1 className="absolute left-[4vw] top-19 text-[23.4vw] leading-[0.78] tracking-[-0.04em] text-foreground md:bottom-[46.5%] md:left-[3vw] md:top-auto md:text-[min(21vw,46svh)]">
            Kimiya
          </h1>

          <PremierPlan cadrage="carte" mouvement={falaise} className="md:hidden">
            <Paroles key={langue} className="bottom-[45%] right-[calc((100%-100vw)/2+0.5rem)] w-52" />
          </PremierPlan>
          <PremierPlan cadrage="fond" mouvement={falaise} className="hidden md:block">
            {/* Le cadre déborde de l'écran quand celui-ci est moins large que le 16:9 : la bulle rentre d'autant. */}
            <Paroles key={langue} className="bottom-[63.5%] right-[max(6%,calc((100%-100vw)*0.38+1.25rem))] w-72" classeQueue="md:max-lg:left-auto md:max-lg:right-10 md:max-lg:-scale-x-100" />
          </PremierPlan>

          <Recitatif className="absolute left-[4vw] top-5 md:left-[3.7vw] md:top-10" />
        </div>
      </div>

      {/* Sous l'horizon sur grand écran, sous la case sur mobile. */}
      <div className="planche relative pt-6 md:absolute md:inset-x-0 md:top-[60%] md:mx-0 md:max-w-none md:pl-[3.7vw] md:pt-0">
        <p className="text-2xl font-bold md:text-3xl">{t("Informaticien polyvalent", "IT generalist")}</p>
        <p className="mt-2 text-lg font-medium">
          {t(
            `24 ans, 13 ans de code, ${projects.length} projets réalisés.`,
            `24 years old, 13 years of coding, ${projects.length} projects built.`
          )}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
          <Button size="lg" onClick={() => document.getElementById("projets")?.scrollIntoView({ behavior: mouvementReduit ? "auto" : "smooth" })}>
            {t("Voir mes projets", "See my projects")}
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/cv">{t("Voir mon CV", "View my resume")}</Link>
          </Button>
        </div>
        <p className="mt-6 text-base font-medium">
          {t("Projet phare : ", "Featured project: ")}
          <Link to={`/projets/${PROJET_PHARE.slug}`} className="lien font-bold">
            {PROJET_PHARE.title}
          </Link>
        </p>
      </div>
    </section>
  )
}
