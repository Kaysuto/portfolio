import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { EntetePage } from '@/components/ui/EntetePage';
import { useSeo } from '@/hooks/useSeo';
import { useLangue, type Bilingue } from '@/lib/langue';


const EXPERIENCES: { company: Bilingue; role: Bilingue; period: Bilingue; missions: Bilingue[] }[] = [
  {
    company: { fr: "Magna Engineered Glass Europe", en: "Magna Engineered Glass Europe" },
    role: { fr: "Informaticien Polyvalent", en: "IT Generalist" },
    period: { fr: "Mai 2026 - Présent", en: "May 2026 – Present" },
    missions: [
      { fr: "Gestion du parc informatique", en: "IT asset management" },
      { fr: "Support utilisateurs", en: "User support" },
      { fr: "Administration réseau", en: "Network administration" },
      { fr: "Maintenance de l'infrastructure interne", en: "Internal infrastructure maintenance" },
      { fr: "Développement des applications internes", en: "Internal application development" }
    ]
  },
  {
    company: { fr: "Experis France & Exaion", en: "Experis France & Exaion" },
    role: { fr: "Technicien Data Center", en: "Data Center Technician" },
    period: { fr: "Février 2023 - Février 2026", en: "February 2023 – February 2026" },
    missions: [
      { fr: "Chargé de la gestion opérationnelle d'un data center (installation, câblage, maintenance)", en: "Day-to-day operations of a data center (installation, cabling, maintenance)" },
      { fr: "Pilotage de l'approvisionnement réseau multi-équipes", en: "Coordinated network provisioning across multiple teams" }
    ]
  },
  {
    company: { fr: "France Travail", en: "France Travail" },
    role: { fr: "Conseiller numérique", en: "Digital Advisor" },
    period: { fr: "Août 2022 - Janvier 2023", en: "August 2022 – January 2023" },
    missions: [
      { fr: "Accueil et assistance des demandeurs d'emploi", en: "Welcoming and assisting job seekers" },
      { fr: "Relance de rendez-vous", en: "Appointment follow-ups" },
      { fr: "Traitement administratif", en: "Administrative processing" },
      { fr: "Utilisation des outils numériques", en: "Day-to-day use of digital tools" },
      { fr: "Animation d'ateliers professionnels", en: "Running career workshops" }
    ]
  },
  {
    company: { fr: "ESCCI et NaturOPeps", en: "ESCCI & NaturOPeps" },
    role: { fr: "Assistant Web Marketing", en: "Web Marketing Assistant" },
    period: { fr: "Août 2021 - Juin 2022", en: "August 2021 – June 2022" },
    missions: [
      { fr: "Analyse et refonte de la stratégie digitale", en: "Analysis and overhaul of the digital strategy" },
      { fr: "Optimisation du contenu (SEO/SEA)", en: "Content optimization (SEO/SEA)" },
      { fr: "Mise en place d'outils de suivi de performance", en: "Setting up performance tracking tools" },
      { fr: "Réalisation d'études stratégiques", en: "Strategic research studies" }
    ]
  },
  {
    company: { fr: "Varenne Gastronomie", en: "Varenne Gastronomie" },
    role: { fr: "Magasinier", en: "Warehouse Operative" },
    period: { fr: "Août 2020 - Octobre 2020", en: "August 2020 – October 2020" },
    missions: [
      { fr: "Chargement de marchandises", en: "Loading goods" },
      { fr: "Réception de commandes", en: "Receiving orders" },
      { fr: "Contrôle qualité et stockage des produits", en: "Quality control and product storage" }
    ]
  },
  {
    company: { fr: "Ayonis, fabricant de métrologie", en: "Ayonis, metrology equipment manufacturer" },
    role: { fr: "Électricien", en: "Electrician" },
    period: { fr: "Novembre 2019 - Décembre 2019", en: "November 2019 – December 2019" },
    missions: [
      { fr: "Installation et connexion d'équipements électriques", en: "Installing and wiring electrical equipment" },
      { fr: "Réparations", en: "Repairs" },
      { fr: "Lecture et création de dossiers d'installation, de maintenance et de mise en service", en: "Reading and writing installation, maintenance and commissioning documentation" }
    ]
  }
];

const COMPETENCES: { category: Bilingue; items: Bilingue[] }[] = [
  { category: { fr: "Systèmes", en: "Systems" }, items: [{ fr: "Windows (Active Directory)", en: "Windows (Active Directory)" }, { fr: "Linux (Debian/Ubuntu/Arch)", en: "Linux (Debian/Ubuntu/Arch)" }] },
  { category: { fr: "Réseaux & Sécurité", en: "Networking & Security" }, items: [{ fr: "TCP/IP", en: "TCP/IP" }, { fr: "SSH", en: "SSH" }, { fr: "VPN", en: "VPN" }, { fr: "Architecture Zero Trust", en: "Zero Trust architecture" }, { fr: "Fail2Ban", en: "Fail2Ban" }, { fr: "Cloudflare", en: "Cloudflare" }] },
  { category: { fr: "Virtualisation & DevOps", en: "Virtualization & DevOps" }, items: [{ fr: "Proxmox", en: "Proxmox" }, { fr: "VMware", en: "VMware" }, { fr: "Hyper-V", en: "Hyper-V" }, { fr: "Docker", en: "Docker" }, { fr: "GitHub Actions (CI/CD)", en: "GitHub Actions (CI/CD)" }, { fr: "Nginx & Apache", en: "Nginx & Apache" }] },
  { category: { fr: "Datacenter", en: "Data center" }, items: [{ fr: "Installation rack", en: "Rack installation" }, { fr: "Câblage", en: "Cabling" }, { fr: "Maintenance", en: "Maintenance" }, { fr: "Stocks & ticketing", en: "Inventory & ticketing" }] },
  { category: { fr: "Frontend", en: "Frontend" }, items: [{ fr: "React", en: "React" }, { fr: "TypeScript", en: "TypeScript" }, { fr: "Next.js", en: "Next.js" }, { fr: "Vue.js", en: "Vue.js" }, { fr: "Tailwind CSS", en: "Tailwind CSS" }, { fr: "Framer Motion", en: "Framer Motion" }, { fr: "Tauri", en: "Tauri" }] },
  { category: { fr: "Backend & Cloud", en: "Backend & Cloud" }, items: [{ fr: "Node.js", en: "Node.js" }, { fr: "Python", en: "Python" }, { fr: "Rust", en: "Rust" }, { fr: "PostgreSQL & MySQL", en: "PostgreSQL & MySQL" }, { fr: "Redis", en: "Redis" }, { fr: "Supabase", en: "Supabase" }, { fr: "Drizzle ORM", en: "Drizzle ORM" }, { fr: "Stripe", en: "Stripe" }, { fr: "Vercel & Cloudflare Workers", en: "Vercel & Cloudflare Workers" }] },
  { category: { fr: "Web Marketing", en: "Web Marketing" }, items: [{ fr: "SEO/SEA", en: "SEO/SEA" }, { fr: "Analytics", en: "Analytics" }, { fr: "Réseaux sociaux", en: "Social media" }] },
  { category: { fr: "Outils", en: "Tools" }, items: [{ fr: "Suite Adobe", en: "Adobe Suite" }, { fr: "Gestion de projet", en: "Project management" }, { fr: "Montage vidéo", en: "Video editing" }] }
];

const FORMATIONS: { annee: string; intitule: Bilingue }[] = [
  { annee: "2022", intitule: { fr: "Titre professionnel (BAC+2) d'Assistant Web Marketing", en: "Professional certificate (2-year degree level) in web marketing" } },
  { annee: "2020", intitule: { fr: "BEP & BAC PRO Électrotechnique (MELEC)", en: "Vocational baccalaureate in electrical engineering (MELEC)" } },
];

const LANGUES: { langue: Bilingue; niveau: Bilingue }[] = [
  { langue: { fr: 'Français', en: 'French' }, niveau: { fr: 'Maternel', en: 'Native' } },
  { langue: { fr: 'Anglais', en: 'English' }, niveau: { fr: 'Niveau B2 avancé', en: 'Upper-intermediate (advanced B2)' } },
];

const CERTIFICATIONS = [
  {
    titre: "Introduction to Cybersecurity",
    emetteur: "Cisco, badge Credly",
    url: "https://www.credly.com/badges/f518dc90-cbd2-4ec2-95e6-b58a35119ffc/linked_in?t=tardcp",
  },
  {
    titre: "Introduction to IoT",
    emetteur: "Cisco Networking Academy",
    url: "https://www.credly.com/badges/9dd2bc13-5bb2-45e9-8261-e20c45d699a1/linked_in?t=teyn8c",
  },
];

/** Une rubrique du CV, ouverte par un trait plein. */
function Rubrique({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="border-t-[2.5px] border-foreground pt-6 md:pt-8">
      <h2 className="mb-8 text-3xl md:text-4xl">{titre}</h2>
      {children}
    </section>
  );
}

export default function CVPage() {
  const { t, l } = useLangue();
  useSeo({
    title: t("Kimiya - CV", "Kimiya - Resume"),
    description: t(
      "CV de Kimiya : Informaticien Polyvalent, expert infrastructure, réseau et développement web full-stack.",
      "Kimiya's resume: IT generalist with expertise in infrastructure, networking and full-stack web development."
    ),
    path: "/cv",
    type: "profile",
  });

  return (
    <div className="planche pb-20 pt-12 md:pb-28 md:pt-28">
      <EntetePage titre={t("Mon CV", "My resume")}>
        <Button asChild size="lg" className="mb-14 mt-8 md:mb-20">
          <a href="mailto:contact@kaysuto.fr">{t("Me contacter par e-mail", "Contact me by email")}</a>
        </Button>
      </EntetePage>

      <div className="space-y-16 md:space-y-20">
        <Rubrique titre={t("Parcours professionnel", "Work experience")}>
          <ol className="space-y-10 md:space-y-12">
            {EXPERIENCES.map((experience) => (
              <li key={`${experience.company.fr}-${experience.period.fr}`} className="grid gap-x-10 gap-y-3 md:grid-cols-[13rem_1fr] lg:grid-cols-[13rem_19rem_1fr]">
                <p className="font-medium text-muted-foreground md:pt-1">{l(experience.period)}</p>
                <div>
                  <h3 className="text-xl">{l(experience.role)}</h3>
                  <p className="font-medium">{l(experience.company)}</p>
                </div>
                <ul className="list-disc space-y-1.5 pl-5 marker:text-accent-texte md:col-start-2 lg:col-start-3">
                  {experience.missions.map((mission) => (
                    <li key={mission.fr} className="text-pretty">{l(mission)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Rubrique>

        <Rubrique titre={t("Compétences", "Skills")}>
          <dl className="grid gap-x-16 gap-y-6 md:grid-cols-2">
            {COMPETENCES.map(({ category, items }) => (
              <div key={category.fr}>
                <dt className="text-xl font-bold">{l(category)}</dt>
                <dd className="mt-1 text-pretty">{items.map((element) => l(element)).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Rubrique>

        <Rubrique titre={t("Formations", "Education")}>
          <ul className="space-y-4">
            {FORMATIONS.map(({ annee, intitule }) => (
              <li key={annee} className="grid gap-x-10 md:grid-cols-[13rem_1fr]">
                <span className="font-medium text-muted-foreground md:pt-1">{annee}</span>
                <h3 className="text-xl">{l(intitule)}</h3>
              </li>
            ))}
          </ul>
        </Rubrique>

        <div className="grid gap-x-16 gap-y-16 md:grid-cols-2">
          <Rubrique titre={t("Certifications", "Certifications")}>
            <ul className="space-y-5">
              {CERTIFICATIONS.map(({ titre, emetteur, url }) => (
                <li key={titre}>
                  <a href={url} target="_blank" rel="noreferrer" className="lien text-xl font-bold">
                    {titre}
                  </a>
                  <p className="mt-1">{emetteur}</p>
                </li>
              ))}
            </ul>
          </Rubrique>

          <Rubrique titre={t("Langues", "Languages")}>
            <dl className="space-y-5">
              {LANGUES.map(({ langue, niveau }) => (
                <div key={langue.fr}>
                  <dt className="text-xl font-bold">{l(langue)}</dt>
                  <dd className="mt-1">{l(niveau)}</dd>
                </div>
              ))}
            </dl>
          </Rubrique>
        </div>
      </div>
    </div>
  );
}
