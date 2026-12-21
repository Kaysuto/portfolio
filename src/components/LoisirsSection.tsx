import { useRef, useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { TechModal } from "@/components/ui/TechModal"
import { ExternalLinkModal } from "@/components/ui/ExternalLinkModal"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { ANIMES, JEUX, CRYPTO, type Anime, type Loisir, type Parrainage } from "@/data/loisirs"
import { RangeeAffiches } from "@/components/ui/AfficheAnime"
import { Fiche, type ElementFiche } from "@/components/ui/Fiche"
import { useLangue, type Bilingue } from "@/lib/langue"
import { cn } from "@/lib/utils"

const ONGLETS: { id: "animes" | "jeux" | "crypto"; nom: Bilingue }[] = [
  { id: "animes", nom: { fr: "Animés", en: "Anime" } },
  { id: "jeux", nom: { fr: "Jeux vidéo", en: "Video games" } },
  { id: "crypto", nom: { fr: "Crypto", en: "Crypto" } },
]

/** Un jeu de la liste : sa ligne entière ouvre sa fiche. */
function LigneJeu({ jeu, onClic }: { jeu: Loisir; onClic: () => void }) {
  const { l } = useLangue()
  return (
    <li className="border-t-2 border-foreground">
      <button type="button" onClick={onClic} aria-haspopup="dialog" className="group flex w-full gap-4 py-5 text-left">
        <img
          src={jeu.iconUrl}
          alt=""
          loading="lazy"
          className={cn("size-12 shrink-0", jeu.vignette ? "object-cover" : "object-contain p-1", jeu.sombre && "dark:brightness-0 dark:invert")}
        />
        <span className="min-w-0">
          <span className="text-xl font-bold decoration-accent decoration-4 underline-offset-4 group-hover:underline">{jeu.nom}</span>
          <span className="block font-medium">{l(jeu.detail)}</span>
          <span className="mt-1.5 block text-base/relaxed text-muted-foreground text-pretty">{l(jeu.description)}</span>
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
    // Le bord pointillé dit « coupon à découper » : c'est un code de réduction.
    <div className="papier flex flex-col gap-3 border-[2.5px] border-dashed border-[#281a2b] p-5 md:p-6">
      <div className="flex items-start gap-3">
        <img src={parrainage.iconUrl} alt="" loading="lazy" className="size-10 shrink-0 object-contain" />
        <span className="min-w-0 flex-1">
          <span className="block text-xl font-bold">{parrainage.nom}</span>
          <span className="block font-medium">{l(parrainage.detail)}</span>
        </span>
        <span className="bg-foreground px-2 py-0.5 text-sm font-bold text-background">{t("Publicité", "Ad")}</span>
      </div>
      <p className="text-base/relaxed text-pretty">{l(parrainage.pourquoi)}</p>
      <p className="text-base/relaxed font-bold text-pretty">{l(parrainage.avantage)}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button onClick={copier} aria-label={t(`Copier le code ${parrainage.code}`, `Copy code ${parrainage.code}`)} className="tracking-wider">
          {parrainage.code}
          {copie ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </Button>
        {parrainage.url && (
          <button type="button" onClick={() => onOuvrir(parrainage)} className="lien font-bold">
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
    visuel: <img src={anime.affiche} alt="" width={320} height={453} className="aspect-[2/3] w-20 shrink-0 border-2 border-foreground object-cover" />,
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
      <span className="grid size-20 shrink-0 place-items-center overflow-hidden border-2 border-foreground bg-card">
        <img
          src={jeu.iconUrl}
          alt=""
          className={cn(jeu.vignette ? "size-full object-cover" : "size-12 object-contain", jeu.sombre && "dark:brightness-0 dark:invert")}
        />
      </span>
    ),
    fond: jeu.iconUrl,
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
    <section id="loisirs" className="py-14 md:py-20">
      <div className="planche">
        <SectionHeading
          title={t("Hors du code", "Off the clock")}
          lead={t(
            "Ce qui m'occupe quand l'éditeur est fermé, et qui finit souvent par y revenir sous forme de projet.",
            "What keeps me busy once the editor is closed, and often comes back to it as a project."
          )}
        />

        <div role="tablist" aria-label={t("Loisirs", "Hobbies")} onKeyDown={clavier} className="flex gap-x-7 border-b-[2.5px] border-foreground md:gap-x-10">
          {ONGLETS.map(({ id, nom }, index) => {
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
                  "-mb-[2.5px] border-b-[7px] pb-2 text-lg font-bold transition-colors duration-100 md:text-xl",
                  actif ? "border-accent" : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {l(nom)}
              </button>
            )
          })}
        </div>

        <div id="loisirs-panneau" role="tabpanel" aria-labelledby={`loisirs-onglet-${ONGLETS[onglet].id}`} className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={ONGLETS[onglet].id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
            >
              {ONGLETS[onglet].id === "animes" && (
                <>
                  <div className="grid gap-x-14 gap-y-4 md:grid-cols-[1fr_auto]">
                    <p className="max-w-[60ch] text-pretty text-lg/relaxed">{l(ANIMES.texte)}</p>
                    <ul className="text-lg">
                      {ANIMES.chiffres.map(({ valeur, libelle }) => (
                        <li key={libelle.fr}>
                          <span className="font-bold">{valeur}</span> {l(libelle)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                    <h3 className="text-xl">{t("Mes derniers 10/10", "My latest 10/10s")}</h3>
                    <button type="button" onClick={() => setOuvert("anilist")} className="lien font-bold">
                      {t("Ma liste sur AniList", "My AniList")}
                    </button>
                  </div>
                  <RangeeAffiches titres={ANIMES.titres} label={t("Mes derniers 10/10", "My latest 10/10s")} onClic={(anime) => ouvrirFiche("animes", ANIMES.titres.indexOf(anime))} />
                </>
              )}

              {ONGLETS[onglet].id === "jeux" && (
                <>
                  <p className="max-w-[60ch] text-pretty text-lg/relaxed">{l(JEUX.texte)}</p>
                  <button type="button" onClick={() => ouvrirLoisir(JEUX.steam)} className="lien mt-3 font-bold">
                    {t("Mon profil Steam", "My Steam profile")}
                  </button>
                  <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
                    {JEUX.liste.map((jeu, index) => (
                      <LigneJeu key={jeu.nom} jeu={jeu} onClic={() => ouvrirFiche("jeux", index)} />
                    ))}
                  </ul>
                </>
              )}

              {ONGLETS[onglet].id === "crypto" && (
                <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_28rem]">
                  <div>
                    <p className="max-w-[60ch] text-pretty text-lg/relaxed">{l(CRYPTO.texte)}</p>
                    <button type="button" onClick={() => ouvrirFiche("kurumi", 0)} aria-haspopup="dialog" className="group mt-8 flex items-center gap-5 text-left">
                      <img
                        src={CRYPTO.anime.affiche}
                        alt=""
                        width={320}
                        height={453}
                        loading="lazy"
                        className="aspect-[2/3] w-28 shrink-0 border-[2.5px] border-foreground object-cover"
                      />
                      <span className="min-w-0">
                        <span className="text-xl font-bold decoration-accent decoration-4 underline-offset-4 group-hover:underline">{CRYPTO.anime.nom}</span>
                        <span className="mt-1.5 block max-w-[42ch] text-base/relaxed text-muted-foreground text-pretty">{l(CRYPTO.anime.texte)}</span>
                      </span>
                    </button>
                  </div>
                  <div className="space-y-4">
                    <CarteParrainage parrainage={CRYPTO.parrainage} onOuvrir={ouvrirParrainage} />
                    <p className="text-sm/relaxed text-muted-foreground text-pretty">{l(CRYPTO.avertissement)}</p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <TechModal
        isOpen={ouvert === "loisir"}
        onClose={() => setOuvert(null)}
        techName={loisir?.nom ?? ""}
        techUrl={loisir?.url ?? ""}
        iconUrl={loisir?.iconUrl}
      />
      <TechModal
        isOpen={ouvert === "anilist"}
        onClose={() => setOuvert(null)}
        techName="AniList"
        techUrl={ANIMES.profil}
        iconUrl="/icons/loisirs/anilist.svg"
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
        icon={<img src={parrainage?.iconUrl} alt="" className="size-8 object-contain" />}
        title={parrainage?.nom ?? ""}
        subtitle={t("Lien de parrainage", "Referral link")}
        url={parrainage?.url ?? ""}
      />
    </section>
  )
}
