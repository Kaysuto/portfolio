import type { Bilingue } from "@/lib/langue"

export type Tech = {
  name: string
  /** Nom du logo dans `public/icons/marques`, servi par le site : une image tierce donnerait l'IP des visiteurs. */
  slug: string
  url: string
  iconUrl?: string
}

export type Strate = {
  id: string
  title: Bilingue
  resume: Bilingue
  techs: Tech[]
}

/** De ce que l'utilisateur touche à ce qui tourne derrière. Le CV en détaille davantage. */
export const STRATES: Strate[] = [
  {
    id: "interface",
    title: { fr: "Frontend & Design", en: "Frontend & Design" },
    resume: {
      fr: "Mes interfaces, du site web à l'app de bureau, avec leurs animations et leurs tests.",
      en: "My interfaces, from websites to desktop apps, with their animations and tests.",
    },
    techs: [
      { name: "React", slug: "react", url: "https://react.dev" },
      { name: "TypeScript", slug: "typescript", url: "https://www.typescriptlang.org" },
      { name: "Next.js", slug: "nextdotjs", url: "https://nextjs.org" },
      { name: "Tailwind CSS", slug: "tailwindcss", url: "https://tailwindcss.com" },
      { name: "Tauri", slug: "tauri", url: "https://tauri.app" },
    ],
  },
  {
    id: "services",
    title: { fr: "Backend & Cloud", en: "Backend & Cloud" },
    resume: {
      fr: "Les API, les bases de données, les paiements et les bots qui font tourner mes projets.",
      en: "The APIs, databases, payments and bots that keep my projects running.",
    },
    techs: [
      { name: "Node.js", slug: "nodedotjs", url: "https://nodejs.org" },
      { name: "Rust", slug: "rust", url: "https://www.rust-lang.org" },
      { name: "Supabase", slug: "supabase", url: "https://supabase.com/", iconUrl: "/icons/marques/supabase.png" },
      { name: "PostgreSQL", slug: "postgresql", url: "https://www.postgresql.org" },
      { name: "Stripe", slug: "stripe", url: "https://stripe.com" },
    ],
  },
  {
    id: "socle",
    title: { fr: "Infrastructure & DevOps", en: "Infrastructure & DevOps" },
    resume: {
      fr: "Les serveurs que je monte et sécurise, les conteneurs, et la CI qui déploie le tout.",
      en: "The servers I set up and secure, the containers, and the CI that deploys it all.",
    },
    techs: [
      { name: "Linux", slug: "linux", url: "https://www.linux.org" },
      { name: "Docker", slug: "docker", url: "https://www.docker.com" },
      { name: "GitHub Actions", slug: "githubactions", url: "https://github.com/features/actions" },
      { name: "Nginx", slug: "nginx", url: "https://nginx.org" },
      { name: "Proxmox", slug: "proxmox", url: "https://www.proxmox.com/", iconUrl: "/icons/marques/proxmox.png" },
    ],
  },
]
