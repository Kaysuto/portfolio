import { useState } from "react"
import { Bulle } from "@/components/ui/Bulle"
import { GitHubModal } from "@/components/ui/GitHubModal"
import { useLangue, type Bilingue } from "@/lib/langue"
import { cn } from "@/lib/utils"

/**
 * Qui je suis : le pseudo, l'âge, le métier et les projets. L'employeur n'est
 * jamais nommé : c'est privé.
 */
const PRESENTATION: Bilingue = {
  fr: "On me connaît sous le pseudo Kaysuto, mais tout le monde m'appelle Kimiya. À 24 ans, j'ai déjà trois ans de datacenter derrière moi. Aujourd'hui informaticien polyvalent, je jongle entre le support, le réseau et les applis internes. À côté, je code depuis 13 ans, avec pas mal d'automatisation pour aller plus vite. Je conçois mes projets, je les développe, je les héberge sur mes propres serveurs et je les maintiens.",
  en: "I go by Kaysuto online, but everyone calls me Kimiya. At 24, I already have three years in a data center behind me. Now an IT generalist, I juggle support, networking and internal apps. On the side, I've been coding for 13 years, with plenty of automation to move faster. I design my projects, build them, host them on my own servers and keep them running.",
}

/**
 * D'où vient chaque compétence. Quatre étapes, donc un yonkoma : la bande en
 * quatre cases du manga. Deux diplômes, un poste en datacenter, et le
 * développement fullstack, appris sur mes propres projets.
 */
const PARCOURS: { quand: Bilingue; source: Bilingue; acquis: Bilingue; sticker: string; decor: string }[] = [
  {
    quand: { fr: "2020", en: "2020" },
    source: { fr: "Bac pro électrotechnique (MELEC)", en: "Vocational diploma in electrical engineering (MELEC)" },
    acquis: { fr: "Les objets connectés", en: "Connected devices" },
    sticker: "reflechit",
    decor: "circuit",
  },
  {
    quand: { fr: "2022", en: "2022" },
    source: {
      fr: "Titre pro assistant web marketing, stage en marketing digital chez Naturopeps",
      en: "Web marketing assistant certification, digital marketing internship at Naturopeps",
    },
    acquis: { fr: "Le référencement et l'animation de communauté", en: "SEO and community management" },
    sticker: "salut",
    decor: "trame",
  },
  {
    quand: { fr: "2023 – 2026", en: "2023 – 2026" },
    source: { fr: "Technicien datacenter", en: "Data center technician" },
    acquis: { fr: "Les systèmes et les réseaux", en: "Systems and networks" },
    sticker: "pouce",
    decor: "baie",
  },
  {
    quand: { fr: "En continu", en: "Ongoing" },
    source: { fr: "Mes propres projets", en: "My own projects" },
    acquis: { fr: "Le développement fullstack et l'automatisation", en: "Full-stack development and automation" },
    sticker: "motive",
    decor: "elan",
  },
]

function Yonkoma() {
  const { l } = useLangue()
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {PARCOURS.map(({ quand, source, acquis, sticker, decor }) => (
        <li key={source.fr} className="flex border-[2.5px] border-foreground bg-card sm:flex-col">
          <div className="relative w-2/5 shrink-0 overflow-hidden border-r-[2.5px] border-foreground bg-secondary sm:aspect-[5/4] sm:w-full sm:border-r-0 sm:border-b-[2.5px]">
            <div aria-hidden="true" className={cn("absolute inset-0", decor)} />
            <img
              src={`/stickers/kimiya-${sticker}.png`}
              alt=""
              width={320}
              height={320}
              loading="lazy"
              className="absolute inset-x-0 bottom-0 mx-auto w-[95%] max-w-52 sm:w-3/4"
            />
          </div>
          <div className="flex-1 p-4 md:p-5">
            <p className="font-medium tabular-nums text-muted-foreground">{l(quand)}</p>
            <h4 className="mt-1 text-lg/snug font-bold text-balance">{l(acquis)}</h4>
            <p className="mt-2 text-base/snug text-muted-foreground text-pretty">{l(source)}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function AboutSection() {
  // Comme partout sur le site, GitHub s'ouvre après une confirmation.
  const [modale, setModale] = useState(false)
  const { t, l } = useLangue()

  return (
    <section id="apropos" className="planche py-14 md:py-20">
      <div className="grid items-end gap-x-14 gap-y-10 md:grid-cols-[minmax(0,20rem)_1fr]">
        {/* Le personnage sort de sa case par le haut ; ses épaules, elles, restent dans le cadre. */}
        <div className="relative mx-auto w-full max-w-72 md:max-w-none">
          <div className="absolute inset-x-0 bottom-0 top-[30%] border-[2.5px] border-foreground bg-secondary">
            <div aria-hidden="true" className="trame absolute inset-0 [mask-image:linear-gradient(transparent_10%,#000)]" />
          </div>
          <img
            src="/personnage/kimiya-portrait.webp"
            alt={t("Portrait de Kimiya, dessiné", "Illustrated portrait of Kimiya")}
            width={960}
            height={1200}
            loading="lazy"
            decoding="async"
            className="relative w-full px-[2.5px] pb-[2.5px]"
          />
        </div>

        <div className="self-center">
          <h2 className="text-[clamp(2.25rem,5.5vw,4.25rem)]">{t("À propos de moi", "About me")}</h2>
          <Bulle queue="gauche" classeQueue="hidden md:block" className="mt-8 max-w-[47rem] px-6 py-6 md:px-9 md:py-8">
            <p className="text-lg/relaxed text-pretty lg:text-xl/relaxed">{l(PRESENTATION)}</p>
            <button type="button" onClick={() => setModale(true)} className="lien mt-4 font-bold">
              {t("Mon GitHub", "My GitHub")}
            </button>
          </Bulle>
        </div>
      </div>

      <h3 className="font-display mb-6 mt-16 text-2xl md:mt-20 md:text-3xl">{t("Mon parcours", "My background")}</h3>
      <Yonkoma />

      <GitHubModal isOpen={modale} onClose={() => setModale(false)} />
    </section>
  )
}
