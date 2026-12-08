import type { Bilingue } from "@/lib/langue"

export type Tech = {
  name: string
  slug: string
  url: string
  iconUrl?: string
}

export type Strate = {
  id: string
  title: Bilingue
  /** Une ligne de contexte, dépliée au survol de la strate. */
  resume: Bilingue
  /** Les cinq premières servent d'aperçu sur la carte de la couche ; le reste s'affiche à l'ouverture. */
  techs: Tech[]
}

/**
 * La stack rangée par profondeur plutôt que par ordre alphabétique : L1 est ce
 * que l'utilisateur touche, L3 ce qui tourne à 3 h du matin sans témoin. C'est
 * la même idée que « de l'infrastructure matérielle au produit logiciel » dans
 * la section « À propos », mais rendue lisible d'un coup d'œil.
 */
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
      { name: "Vue.js", slug: "vuedotjs", url: "https://vuejs.org" },
      { name: "TanStack", slug: "tanstack", url: "https://tanstack.com" },
      { name: "Framer Motion", slug: "framer", url: "https://motion.dev" },
      { name: "Vite", slug: "vite", url: "https://vite.dev" },
      { name: "Zod", slug: "zod", url: "https://zod.dev" },
      { name: "Tiptap", slug: "tiptap", url: "https://tiptap.dev", iconUrl: "https://avatars.githubusercontent.com/u/16939337?s=48&v=4" },
      { name: "Vitest", slug: "vitest", url: "https://vitest.dev" },
      { name: "Playwright", slug: "playwright", url: "https://playwright.dev", iconUrl: "https://playwright.dev/img/playwright-logo.svg" },
      { name: "shadcn/ui", slug: "shadcnui", url: "https://ui.shadcn.com" },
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
      { name: "Supabase", slug: "supabase", url: "https://supabase.com/", iconUrl: "https://i.imgur.com/xEZuSit.png" },
      { name: "PostgreSQL", slug: "postgresql", url: "https://www.postgresql.org" },
      { name: "Stripe", slug: "stripe", url: "https://stripe.com" },
      { name: "Python", slug: "python", url: "https://www.python.org" },
      { name: "Sockets", slug: "sockets", url: "https://docs.python.org/fr/3/library/socket.html", iconUrl: "/icons/sockets.svg" },
      { name: "Better Auth", slug: "betterauth", url: "https://www.better-auth.com", iconUrl: "https://avatars.githubusercontent.com/u/170741193?s=48&v=4" },
      { name: "Vercel", slug: "vercel", url: "https://vercel.com" },
      { name: "Cloudflare", slug: "cloudflare", url: "https://www.cloudflare.com" },
      { name: "Cloudflare Workers", slug: "cloudflareworkers", url: "https://workers.cloudflare.com" },
      { name: "Infomaniak", slug: "infomaniak", url: "https://www.infomaniak.com" },
      { name: "Brevo", slug: "brevo", url: "https://www.brevo.com" },
      { name: "Discord.js", slug: "discorddotjs", url: "https://discord.js.org" },
      { name: "MySQL", slug: "mysql", url: "https://www.mysql.com" },
      { name: "Redis", slug: "redis", url: "https://redis.io" },
      { name: "Drizzle ORM", slug: "drizzle", url: "https://orm.drizzle.team" },
      { name: "Caching", slug: "caching", url: "https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Caching", iconUrl: "/icons/caching.svg" },
      { name: "Search Indexing", slug: "searchindexing", url: "https://www.meilisearch.com", iconUrl: "/icons/search-indexing.svg" },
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
      { name: "Proxmox", slug: "proxmox", url: "https://www.proxmox.com/", iconUrl: "https://i.imgur.com/TvQIvQ1.png" },
      { name: "Apache", slug: "apache", url: "https://httpd.apache.org" },
      { name: "Fail2Ban", slug: "fail2ban", url: "https://www.fail2ban.org", iconUrl: "https://avatars.githubusercontent.com/u/1087378?s=48&v=4" },
      { name: "VMware", slug: "vmware", url: "https://www.vmware.com" },
      { name: "Nomachine", slug: "nomachine", url: "https://www.nomachine.com", iconUrl: "https://i.imgur.com/zLq6xEm.png" },
      { name: "Nexterm", slug: "nexterm", url: "https://nexterm.dev", iconUrl: "https://raw.githubusercontent.com/gnmyt/Nexterm/main/client/public/assets/img/favicon.svg" },
      { name: "XPipe", slug: "xpipe", url: "https://xpipe.io", iconUrl: "https://avatars.githubusercontent.com/u/93734037?s=48&v=4" },
      { name: "WinSCP", slug: "winscp", url: "https://winscp.net", iconUrl: "https://avatars.githubusercontent.com/u/39923081?s=48&v=4" },
      { name: "YAML", slug: "yaml", url: "https://yaml.org/" },
    ],
  },
]
