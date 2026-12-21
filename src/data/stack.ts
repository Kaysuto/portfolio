import type { Bilingue } from "@/lib/langue"

export type Tech = {
  name: string
  url: string
}

export type Strate = {
  id: string
  title: Bilingue
  /** Une ligne de contexte, sous le titre de la strate. */
  resume: Bilingue
  /** Les cinq premières sont les principales : elles s'affichent en plus grand. */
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
      { name: "React", url: "https://react.dev" },
      { name: "TypeScript", url: "https://www.typescriptlang.org" },
      { name: "Next.js", url: "https://nextjs.org" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com" },
      { name: "Tauri", url: "https://tauri.app" },
      { name: "Vue.js", url: "https://vuejs.org" },
      { name: "TanStack", url: "https://tanstack.com" },
      { name: "Framer Motion", url: "https://motion.dev" },
      { name: "Vite", url: "https://vite.dev" },
      { name: "Zod", url: "https://zod.dev" },
      { name: "Tiptap", url: "https://tiptap.dev" },
      { name: "Vitest", url: "https://vitest.dev" },
      { name: "Playwright", url: "https://playwright.dev" },
      { name: "shadcn/ui", url: "https://ui.shadcn.com" },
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
      { name: "Node.js", url: "https://nodejs.org" },
      { name: "Rust", url: "https://www.rust-lang.org" },
      { name: "Supabase", url: "https://supabase.com/" },
      { name: "PostgreSQL", url: "https://www.postgresql.org" },
      { name: "Stripe", url: "https://stripe.com" },
      { name: "Python", url: "https://www.python.org" },
      { name: "Sockets", url: "https://docs.python.org/fr/3/library/socket.html" },
      { name: "Better Auth", url: "https://www.better-auth.com" },
      { name: "Vercel", url: "https://vercel.com" },
      { name: "Cloudflare", url: "https://www.cloudflare.com" },
      { name: "Cloudflare Workers", url: "https://workers.cloudflare.com" },
      { name: "Infomaniak", url: "https://www.infomaniak.com" },
      { name: "Brevo", url: "https://www.brevo.com" },
      { name: "Discord.js", url: "https://discord.js.org" },
      { name: "MySQL", url: "https://www.mysql.com" },
      { name: "Redis", url: "https://redis.io" },
      { name: "Drizzle ORM", url: "https://orm.drizzle.team" },
      { name: "Caching", url: "https://developer.mozilla.org/fr/docs/Web/HTTP/Guides/Caching" },
      { name: "Search Indexing", url: "https://www.meilisearch.com" },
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
      { name: "Linux", url: "https://www.linux.org" },
      { name: "Docker", url: "https://www.docker.com" },
      { name: "GitHub Actions", url: "https://github.com/features/actions" },
      { name: "Nginx", url: "https://nginx.org" },
      { name: "Proxmox", url: "https://www.proxmox.com/" },
      { name: "Apache", url: "https://httpd.apache.org" },
      { name: "Fail2Ban", url: "https://www.fail2ban.org" },
      { name: "VMware", url: "https://www.vmware.com" },
      { name: "Nomachine", url: "https://www.nomachine.com" },
      { name: "Nexterm", url: "https://nexterm.dev" },
      { name: "XPipe", url: "https://xpipe.io" },
      { name: "WinSCP", url: "https://winscp.net" },
      { name: "YAML", url: "https://yaml.org/" },
    ],
  },
]
