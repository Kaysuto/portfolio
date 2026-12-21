import { useState, useEffect, useCallback } from "react"
import { User, Layers, FolderOpen, Gamepad2, Mail, FileText, BookOpen } from "lucide-react"
import { ThemeController } from "./ThemeController"
import { CLASSE_ONGLET } from "./classeOnglet"
import { useLangue, type Bilingue } from "@/lib/langue"
import { cn } from "@/lib/utils"
import { useNavigate, useLocation } from "react-router-dom"
import { preloadRoute } from "@/routes/lazyRoutes"

type NavLink = { href: string; id: string; label: Bilingue; icon: React.ElementType }

const LIENS_DEFILEMENT: NavLink[] = [
  { href: "#apropos", id: "apropos", label: { fr: "À propos", en: "About" }, icon: User },
  { href: "#stack", id: "stack", label: { fr: "Stack", en: "Stack" }, icon: Layers },
  { href: "#projets", id: "projets", label: { fr: "Projets", en: "Projects" }, icon: FolderOpen },
  { href: "#loisirs", id: "loisirs", label: { fr: "Loisirs", en: "Hobbies" }, icon: Gamepad2 },
  { href: "#contact", id: "contact", label: { fr: "Contact", en: "Contact" }, icon: Mail },
]

const LIENS_ROUTES: NavLink[] = [
  { href: "/cv", id: "cv", label: { fr: "CV", en: "Resume" }, icon: FileText },
  { href: "/bio", id: "bio", label: { fr: "Bio", en: "Bio" }, icon: BookOpen },
]

/**
 * La barre d'onglets mobile n'a ni « Stack » ni « Loisirs » : avec le thème, ils
 * auraient fait des cellules où plus aucun libellé ne tient. Les sections
 * gardent leur place dans la barre desktop, et le pied de page en donne le
 * raccourci.
 */
const LIENS_MOBILE = [...LIENS_DEFILEMENT.filter(lien => lien.id !== "stack" && lien.id !== "loisirs"), ...LIENS_ROUTES]

/** Entrée de la barre desktop, partagée par le groupe d'ancres et celui des pages. */
function LienNav({
  lien,
  estActif,
  onClic,
  onSurvol,
}: {
  lien: NavLink
  estActif: boolean
  onClic: (lien: NavLink) => void
  onSurvol: (lien: NavLink) => void
}) {
  const { l } = useLangue()
  return (
    <button
      onClick={() => onClic(lien)}
      onMouseEnter={() => onSurvol(lien)}
      onFocus={() => onSurvol(lien)}
      aria-current={estActif ? "page" : undefined}
      className={cn(
        "h-full border-b-[6px] pt-1.5 font-bold transition-colors duration-100 -outline-offset-3",
        estActif ? "border-accent" : "border-transparent hover:border-border"
      )}
    >
      {l(lien.label)}
    </button>
  )
}

export function Navbar() {
  const { l, t } = useLangue()
  const navigate = useNavigate()
  const location = useLocation()

  const [idActif, setIdActif] = useState<string | null>(null)

  // Espion de défilement via IntersectionObserver
  useEffect(() => {
    const routeCorrespondante = LIENS_ROUTES.find(lien => lien.href === location.pathname)
    if (routeCorrespondante) { setIdActif(routeCorrespondante.id); return }

    const enIntersection = new Set<string>()
    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach(entree => {
          if (entree.isIntersecting) enIntersection.add(entree.target.id)
          else enIntersection.delete(entree.target.id)
        })
        const premier = LIENS_DEFILEMENT.find(lien => enIntersection.has(lien.id))
        setIdActif(premier?.id ?? null)
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    const observerTout = () => {
      LIENS_DEFILEMENT.forEach(lien => {
        const element = document.getElementById(lien.id)
        if (element) observateur.observe(element)
      })
    }
    observerTout()
    const minuteurs = [200, 800, 2000].map(delai => setTimeout(observerTout, delai))
    return () => { minuteurs.forEach(clearTimeout); observateur.disconnect() }
  }, [location.pathname])

  // Défilement en attente après une navigation
  useEffect(() => {
    const cible = sessionStorage.getItem("scrollToSection")
    if (!cible || location.pathname !== "/") return
    // L'accueil n'est monté qu'après la sortie animée de la page quittée, et ses
    // sections arrivent à la demande : on attend que la cible existe (2 s au plus).
    let essais = 0
    const minuteur = setInterval(() => {
      const element = document.getElementById(cible)
      if (!element && ++essais < 20) return
      clearInterval(minuteur)
      sessionStorage.removeItem("scrollToSection")
      element?.scrollIntoView({ behavior: "smooth" })
    }, 100)
    return () => clearInterval(minuteur)
  }, [location.pathname])

  const gererClicLien = useCallback((lien: NavLink) => {
    if (lien.href.startsWith("/")) { navigate(lien.href); return }
    if (location.pathname !== "/") {
      sessionStorage.setItem("scrollToSection", lien.id)
      navigate("/")
      return
    }
    document.getElementById(lien.id)?.scrollIntoView({ behavior: "smooth" })
  }, [navigate, location.pathname])

  const gererSurvolLien = useCallback((lien: NavLink) => {
    if (lien.href.startsWith("/")) preloadRoute(lien.href)
  }, [])

  const gererClicLogo = useCallback(() => {
    if (location.pathname !== "/") { navigate("/"); return }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [navigate, location.pathname])

  return (
    <>
      {/* Grand écran : une barre pleine, les ancres de l'accueil à gauche, les pages à droite. */}
      <header className="fixed inset-x-0 top-0 z-40 hidden border-b-[2.5px] border-foreground bg-background theme-fade md:block">
        <nav aria-label={t("Navigation principale", "Main navigation")} className="planche flex h-[calc(3.5rem-2.5px)] items-stretch gap-x-6 lg:gap-x-9">
          <button onClick={gererClicLogo} className="font-display mr-2 text-xl -outline-offset-3 lg:mr-6">
            Kimiya
          </button>
          <ul className="flex gap-x-5 lg:gap-x-8" aria-label={t("Sections de l'accueil", "Home sections")}>
            {LIENS_DEFILEMENT.map(lien => (
              <li key={lien.id}>
                <LienNav lien={lien} estActif={idActif === lien.id} onClic={gererClicLien} onSurvol={gererSurvolLien} />
              </li>
            ))}
          </ul>
          <ul className="ml-auto flex gap-x-5 lg:gap-x-8" aria-label="Pages">
            {LIENS_ROUTES.map(lien => (
              <li key={lien.id}>
                <LienNav lien={lien} estActif={idActif === lien.id} onClic={gererClicLien} onSurvol={gererSurvolLien} />
              </li>
            ))}
          </ul>
          <ThemeController />
        </nav>
      </header>

      {/*
        Mobile : une barre d'onglets ancrée en bas, seule barre à l'écran. Six
        colonnes égales et libellés toujours visibles : n'afficher que celui de
        l'onglet actif faisait sauter ses voisins à chaque défilement.
      */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t-[2.5px] border-foreground bg-background pb-[env(safe-area-inset-bottom,0px)] theme-fade md:hidden"
        aria-label={t("Navigation principale", "Main navigation")}
      >
        <ul className="grid grid-cols-6">
          {LIENS_MOBILE.map((lien) => {
            const Icone = lien.icon
            const estActif = idActif === lien.id
            return (
              <li key={lien.id}>
                <button
                  onClick={() => gererClicLien(lien)}
                  onTouchStart={() => gererSurvolLien(lien)}
                  aria-current={estActif ? "page" : undefined}
                  className={cn(CLASSE_ONGLET, estActif ? "border-accent font-bold" : "border-transparent font-medium text-muted-foreground")}
                >
                  <Icone className="size-5 shrink-0" strokeWidth={estActif ? 2.5 : 2} aria-hidden="true" />
                  <span className="max-w-full truncate">{l(lien.label)}</span>
                </button>
              </li>
            )
          })}

          {/* Dernière colonne : le thème, au gabarit des onglets. La langue est dans le pied de page. */}
          <li>
            <ThemeController variante="onglet" />
          </li>
        </ul>
      </nav>
    </>
  )
}
