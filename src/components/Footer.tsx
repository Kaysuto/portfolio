import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { preloadRoute } from "@/routes/lazyRoutes"
import {
  GitHubFooterModal,
  TwitchFooterModal,
  YouTubeFooterModal,
} from "./ui/SocialModals"
import { useLangue, type Bilingue } from "@/lib/langue"
import { AvisPortfolio } from "./AvisPortfolio"
import { LangueController } from "./LangueController"

/**
 * Aucun réseau n'ouvre son lien directement : chacun passe par l'interstitiel
 * de sortie du site, comme partout ailleurs.
 */
const RESEAUX = [
  { id: "github", label: "GitHub" },
  { id: "youtube", label: "YouTube" },
  { id: "twitch", label: "Twitch" },
] as const

type IdReseau = (typeof RESEAUX)[number]["id"]

const SECTIONS_ACCUEIL: { id: string; label: Bilingue }[] = [
  { id: "apropos", label: { fr: "À propos", en: "About" } },
  { id: "stack", label: { fr: "Stack", en: "Stack" } },
  { id: "projets", label: { fr: "Projets", en: "Projects" } },
  { id: "loisirs", label: { fr: "Loisirs", en: "Hobbies" } },
  { id: "contact", label: { fr: "Contact", en: "Contact" } },
]

const PAGES: { to: string; label: Bilingue }[] = [
  { to: "/cv", label: { fr: "CV", en: "Resume" } },
  { to: "/bio", label: { fr: "Bio", en: "Bio" } },
  { to: "/legal-notice", label: { fr: "Mentions légales", en: "Legal notice" } },
]

const lien = "inline-block py-0.5 decoration-accent decoration-4 underline-offset-4 hover:underline"

export function Footer() {
  const { t, l } = useLangue()
  const anneeCourante = new Date().getFullYear()
  const [reseauOuvert, setReseauOuvert] = useState<IdReseau | null>(null)
  const fermerModale = () => setReseauOuvert(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  /*
    Même trajet que les liens de la barre de navigation : `scrollIntoView` et le
    `scroll-margin-top` des sections. Hors de l'accueil (CV, Bio), la section
    n'existe pas : la cible passe par `scrollToSection`, que la navbar consomme
    une fois revenue sur « / ». Sans ce relais, les liens ne faisaient rien.
  */
  const defilerVersSection = (id: string) => {
    if (pathname !== "/") {
      sessionStorage.setItem("scrollToSection", id)
      navigate("/")
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t-[2.5px] border-foreground">
      <div className="planche grid gap-x-16 gap-y-10 py-12 md:grid-cols-[1fr_auto_auto_auto] md:py-16">
        <div>
          <button
            onClick={() => defilerVersSection("accueil")}
            className="font-display text-3xl"
            aria-label={t("Retour en haut de la page d'accueil", "Back to the top of the home page")}
          >
            Kimiya
          </button>
          <p className="mt-2 text-muted-foreground">{t("Merci pour la visite, à bientôt !", "Thanks for stopping by, see you soon!")}</p>
          <AvisPortfolio />
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 md:contents">
          <nav aria-label={t("Accueil", "Home")}>
            <h2 className="font-sans! text-lg font-bold!">{t("Accueil", "Home")}</h2>
            <ul className="mt-2 space-y-1.5">
              {SECTIONS_ACCUEIL.map(({ id, label }) => (
                <li key={id}>
                  <button onClick={() => defilerVersSection(id)} className={lien}>
                    {l(label)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Pages">
            <h2 className="font-sans! text-lg font-bold!">Pages</h2>
            <ul className="mt-2 space-y-1.5">
              {PAGES.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} onMouseEnter={() => preloadRoute(to)} onFocus={() => preloadRoute(to)} className={lien}>
                    {l(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans! text-lg font-bold!">{t("Ailleurs", "Elsewhere")}</h2>
            <ul className="mt-2 space-y-1.5">
              {RESEAUX.map(({ id, label }) => (
                <li key={id}>
                  <button onClick={() => setReseauOuvert(id)} className={lien}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Dernière ligne : les droits à gauche, la langue à droite (détectée d'office, corrigeable ici). */}
      <div className="planche flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] text-base text-muted-foreground md:pb-8">
        <p>
          © 2015–{anneeCourante} Kimiya, {t("tous droits réservés", "all rights reserved")}
        </p>
        <LangueController />
      </div>

      <GitHubFooterModal isOpen={reseauOuvert === "github"} onClose={fermerModale} />
      <YouTubeFooterModal isOpen={reseauOuvert === "youtube"} onClose={fermerModale} />
      <TwitchFooterModal isOpen={reseauOuvert === "twitch"} onClose={fermerModale} />
    </footer>
  )
}
