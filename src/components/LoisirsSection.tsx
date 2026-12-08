import { useRef, useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Copy, ArrowUpRight, Gamepad2, Tv, Wallet, type LucideIcon } from "lucide-react"
import { toast } from "sonner"
import { TechModal } from "@/components/ui/TechModal"
import { ExternalLinkModal } from "@/components/ui/ExternalLinkModal"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { EASE_OUT, fadeInUp, staggerContainer, VIEWPORT } from "@/lib/animations"
import { ANIMES, JEUX, CRYPTO, type Anime, type Loisir, type Parrainage } from "@/data/loisirs"
import { RangeeAffiches } from "@/components/ui/AfficheAnime"
import { Fiche, type ElementFiche } from "@/components/ui/Fiche"
import { useLangue, type Bilingue } from "@/lib/langue"
import { cn } from "@/lib/utils"

const icone = (loisir: Loisir) => loisir.iconUrl || `https://cdn.simpleicons.org/${loisir.slug}`

const ONGLETS: { id: "animes" | "jeux" | "crypto"; nom: Bilingue; icone: LucideIcon }[] = [
  { id: "animes", nom: { fr: "Animés", en: "Anime" }, icone: Tv },
  { id: "jeux", nom: { fr: "Jeux vidéo", en: "Video games" }, icone: Gamepad2 },
  { id: "crypto", nom: { fr: "Crypto", en: "Crypto" }, icone: Wallet },
]

/** Carte d'un jeu ou d'un service : cliquable seulement si elle a un site à ouvrir. */
function CarteLoisir({ loisir, onClic }: { loisir: Loisir; onClic: (loisir: Loisir) => void }) {
  const { l } = useLangue()
  return (
    <li>
      <button
        type="button"
        onClick={() => onClic(loisir)}
        className="group flex h-full w-full gap-4 rounded-xl border border-border bg-card p-4 text-left transition-[border-color,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-accent/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted ring-1 ring-foreground/5">
          <img
            src={icone(loisir)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={cn(
              loisir.vignette ? "size-full object-cover" : "size-6 rounded object-contain",
              loisir.sombre && "dark:brightness-0 dark:invert"
            )}
          />
        </span>
        <span className="min-w-0">
          <span className="flex items-baseline gap-2">
            <span className="font-semibold text-foreground">{loisir.nom}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-texte"
            />
          </span>
          <span className="mt-0.5 block font-mono text-xs text-accent-texte">{l(loisir.detail)}</span>
          <span className="mt-2 block text-sm/relaxed text-muted-foreground text-pretty">{l(loisir.description)}</span>
        </span>
      </button>
    </li>
  )
}

/** Code de parrainage : copiable d'un clic, et le lien passe par la même confirmation que tout le site. */
function CarteParrainage({ parrainage, onOuvrir }: { parrainage: Parrainage; onOuvrir: (parrainage: Parrainage) => void }) {
  const { t, l } = useLangue()
  const [copie, setCopie] = useState(false)

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(parrainage.code)
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    } catch {
      toast.error(t("Erreur lors de la copie", "Couldn't copy the code"))
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-dashed border-accent/40 bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted ring-1 ring-foreground/5">
          <img src={parrainage.iconUrl} alt="" aria-hidden="true" loading="lazy" className="size-6 rounded object-contain" />
        </span>
        <span className="min-w-0">
          <span className="block font-semibold text-foreground">{parrainage.nom}</span>
          <span className="mt-0.5 block font-mono text-xs text-accent-texte">{l(parrainage.detail)}</span>
        </span>
        <span className="ml-auto rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          {t("Publicité", "Ad")}
        </span>
      </div>
      <p className="text-sm/relaxed text-muted-foreground text-pretty">{l(parrainage.pourquoi)}</p>
      <p className="text-sm/relaxed text-foreground text-pretty">{l(parrainage.avantage)}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={copier}
          aria-label={t(`Copier le code ${parrainage.code}`, `Copy code ${parrainage.code}`)}
          className="flex h-9 items-center gap-2 rounded-md border border-border bg-background px-3 font-mono text-sm text-foreground transition-[background-color,scale] duration-150 hover:bg-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {parrainage.code}
          {copie ? <Check className="size-4 text-success" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        </button>
        {parrainage.url && (
          <button
            type="button"
            onClick={() => onOuvrir(parrainage)}
            className="lien-souligne text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("Ouvrir le lien", "Open the link")}
          </button>
        )}
      </div>
    </div>
  )
}

export function LoisirsSection() {
  const { t, l } = useLangue()
  // Le contenu reste en place pendant la sortie de la modale : seul `ouvert` repasse à faux.
  const [loisir, setLoisir] = useState<Loisir | null>(null)
  const [parrainage, setParrainage] = useState<Parrainage | null>(null)
  const [ouvert, setOuvert] = useState<"loisir" | "parrainage" | "anilist" | "fiche" | null>(null)
  const ouvrirLoisir = (choix: Loisir) => { setLoisir(choix); setOuvert("loisir") }
  const [fiche, setFiche] = useState<{ groupe: "animes" | "jeux" | "kurumi"; index: number }>({ groupe: "animes", index: 0 })
  const ouvrirFiche = (groupe: "animes" | "jeux" | "kurumi", index: number) => { setFiche({ groupe, index }); setOuvert("fiche") }

  const depuisAnime = (anime: Anime): ElementFiche => ({
    cle: `anime-${anime.idAnilist}`,
    nom: anime.nom,
    visuel: <img src={anime.affiche} alt="" width={320} height={453} className="aspect-[2/3] w-16 shrink-0 rounded-md object-cover ring-1 ring-foreground/10" />,
    fond: anime.affiche,
    details: [
      anime.annee,
      anime.episodes && t(`${anime.episodes} épisode${anime.episodes > 1 ? "s" : ""}`, `${anime.episodes} episode${anime.episodes > 1 ? "s" : ""}`),
      anime.studio,
    ]
      .filter(Boolean)
      .join(" · "),
    texte: l(anime.resume),
    trailer: anime.trailer,
    lien: { url: `https://anilist.co/anime/${anime.idAnilist}`, libelle: t("Fiche complète sur AniList", "Full page on AniList") },
  })
  const depuisJeu = (jeu: Loisir): ElementFiche => ({
    cle: `jeu-${jeu.slug}`,
    nom: jeu.nom,
    visuel: (
      <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10">
        <img
          src={icone(jeu)}
          alt=""
          className={cn(jeu.vignette ? "size-full object-cover" : "size-9 object-contain", jeu.sombre && "dark:brightness-0 dark:invert")}
        />
      </span>
    ),
    fond: icone(jeu),
    details: l(jeu.detail),
    texte: l(jeu.description),
    trailer: jeu.trailer,
    lien: { url: jeu.url, libelle: t("Site officiel", "Official website") },
  })
  const fiches = {
    animes: ANIMES.titres.map(depuisAnime),
    jeux: JEUX.liste.map(depuisJeu),
    kurumi: [depuisAnime(CRYPTO.anime)],
  }
  const ouvrirParrainage = (choix: Parrainage) => { setParrainage(choix); setOuvert("parrainage") }
  const [onglet, setOnglet] = useState(0)
  const boutons = useRef<(HTMLButtonElement | null)[]>([])

  // Flèches gauche et droite, Début et Fin : le clavier attendu d'une liste d'onglets.
  const clavier = (evenement: KeyboardEvent) => {
    const cible = { ArrowRight: onglet + 1, ArrowLeft: onglet - 1, Home: 0, End: ONGLETS.length - 1 }[evenement.key]
    if (cible === undefined) return
    evenement.preventDefault()
    const index = (cible + ONGLETS.length) % ONGLETS.length
    setOnglet(index)
    boutons.current[index]?.focus()
  }

  return (
    <section id="loisirs" className="py-10 lg:py-14 px-6 lg:px-12 relative">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={staggerContainer}
      >
        <SectionHeading
          title={t(<>Hors du <span className="text-accent-texte">code</span></>, <>Off the <span className="text-accent-texte">clock</span></>)}
          lead={t(
            "Ce qui m'occupe quand l'éditeur est fermé, et qui finit souvent par y revenir sous forme de projet.",
            "What keeps me busy once the editor is closed, and often comes back to it as a project."
          )}
        />

        <motion.div variants={fadeInUp} className="mt-10">
          {/* Une pastille glisse sous l'onglet actif, comme dans la barre de navigation. */}
          <div
            role="tablist"
            aria-label={t("Loisirs", "Hobbies")}
            onKeyDown={clavier}
            className="inline-flex rounded-xl border border-border bg-card p-1"
          >
            {ONGLETS.map(({ id, nom, icone: Icone }, index) => {
              const actif = index === onglet
              return (
                <button
                  key={id}
                  ref={(bouton) => {
                    boutons.current[index] = bouton
                  }}
                  type="button"
                  role="tab"
                  id={`loisirs-onglet-${id}`}
                  aria-selected={actif}
                  aria-controls="loisirs-panneau"
                  tabIndex={actif ? 0 : -1}
                  onClick={() => setOnglet(index)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4",
                    actif ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {actif && (
                    <motion.span
                      layoutId="loisirs-pastille"
                      transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                      className="absolute inset-0 rounded-lg bg-muted"
                      aria-hidden="true"
                    />
                  )}
                  <Icone className="relative size-4" aria-hidden="true" />
                  <span className="relative">{l(nom)}</span>
                </button>
              )
            })}
          </div>

          <div id="loisirs-panneau" role="tabpanel" aria-labelledby={`loisirs-onglet-${ONGLETS[onglet].id}`} className="mt-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={ONGLETS[onglet].id}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
              >
                {ONGLETS[onglet].id === "animes" && (
                  <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12">
                    <div>
                      <p className="text-pretty text-base/relaxed text-muted-foreground">{l(ANIMES.texte)}</p>
                      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                        {ANIMES.chiffres.map(({ valeur, libelle }) => (
                          <li key={libelle.fr}>
                            <span className="block text-2xl font-semibold tracking-tight tabular-nums text-foreground">{valeur}</span>
                            <span className="text-xs text-muted-foreground">{l(libelle)}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setOuvert("anilist")}
                        className="lien-souligne mt-6 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {t("Ma liste sur AniList", "My AniList")}
                      </button>
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        {t("Mes derniers 10/10", "My latest 10/10s")}
                      </p>
                      <RangeeAffiches titres={ANIMES.titres} label={t("Mes derniers 10/10", "My latest 10/10s")} onClic={(anime) => ouvrirFiche("animes", ANIMES.titres.indexOf(anime))} />
                    </div>
                  </div>
                )}

                {ONGLETS[onglet].id === "jeux" && (
                  <div>
                    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                      <p className="max-w-[70ch] text-pretty text-base/relaxed text-muted-foreground">{l(JEUX.texte)}</p>
                      <button
                        type="button"
                        onClick={() => ouvrirLoisir(JEUX.steam)}
                        className="lien-souligne text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {t("Mon profil Steam", "My Steam profile")}
                      </button>
                    </div>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {JEUX.liste.map((jeu, index) => (
                        <CarteLoisir key={jeu.nom} loisir={jeu} onClic={() => ouvrirFiche("jeux", index)} />
                      ))}
                    </ul>
                  </div>
                )}

                {ONGLETS[onglet].id === "crypto" && (
                  <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-12">
                    <div className="space-y-6">
                      <p className="text-pretty text-base/relaxed text-muted-foreground">{l(CRYPTO.texte)}</p>
                        <button
                          type="button"
                          onClick={() => ouvrirFiche("kurumi", 0)}
                          className="group flex w-full items-center gap-4 rounded-xl border border-border bg-card p-3 text-left transition-[border-color,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-accent/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <img
                            src={CRYPTO.anime.affiche}
                            alt=""
                            width={320}
                            height={453}
                            loading="lazy"
                            className="aspect-[2/3] w-16 shrink-0 rounded-md object-cover ring-1 ring-foreground/10"
                          />
                          <span className="min-w-0">
                            <span className="block font-semibold text-foreground">{CRYPTO.anime.nom}</span>
                            <span className="mt-1 block text-sm/relaxed text-muted-foreground text-pretty">{l(CRYPTO.anime.texte)}</span>
                          </span>
                        </button>
                    </div>
                    <div className="space-y-4">
                      <CarteParrainage parrainage={CRYPTO.parrainage} onOuvrir={ouvrirParrainage} />
                      <p className="text-xs/relaxed text-muted-foreground text-pretty">{l(CRYPTO.avertissement)}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      <TechModal
        isOpen={ouvert === "loisir"}
        onClose={() => setOuvert(null)}
        techName={loisir?.nom ?? ""}
        techUrl={loisir?.url ?? ""}
        techIcon={loisir?.slug ?? ""}
        iconUrl={loisir?.iconUrl}
      />
      <TechModal
        isOpen={ouvert === "anilist"}
        onClose={() => setOuvert(null)}
        techName="AniList"
        techUrl={ANIMES.profil}
        techIcon="anilist"
      />
      <Fiche
        liste={fiches[fiche.groupe]}
        index={fiche.index}
        isOpen={ouvert === "fiche"}
        onClose={() => setOuvert(null)}
        onIndex={(index) => setFiche({ ...fiche, index })}
      />
      <ExternalLinkModal
        isOpen={ouvert === "parrainage"}
        onClose={() => setOuvert(null)}
        icon={<img src={parrainage?.iconUrl} alt="" className="size-6 object-contain" />}
        title={parrainage?.nom ?? ""}
        subtitle={t("Lien de parrainage", "Referral link")}
        url={parrainage?.url ?? ""}
      />
    </section>
  )
}
