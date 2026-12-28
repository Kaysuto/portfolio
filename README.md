# Portfolio de Kimiya

Le code de [kaysuto.fr](https://kaysuto.fr), en français et en anglais, avec thème clair et sombre.

## Stack

React 19 · TypeScript 6 · Vite 8 · Tailwind CSS 4 · React Router 7 · Framer Motion · shadcn/Radix UI · Sonner · Phosphor Icons

## Démarrage

```bash
npm install
npm run dev        # serveur de dev — port 5173
npm run typecheck  # tsc --noEmit
npm run lint       # ESLint
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
```

## Structure

```
src/
├── components/     # Sections (Hero, À propos, Stack, Projets, Loisirs, Contact…) + ui/
├── hooks/          # Hooks (thème, titre, SEO, modales)
├── lib/            # Utilitaires (thème, langue FR/EN, avis Supabase, schéma contact)
├── pages/          # Pages secondaires (Bio, CV, Mentions légales)
├── routes/         # Chargement différé des pages
├── services/       # Liens de la page Bio
└── data/           # Données statiques (projets, stack, loisirs, liens)
api/contact.ts      # Endpoint du formulaire de contact
supabase/avis.sql   # Schéma de la table des avis
public/             # manifest.json, sw.js, icônes, robots, sitemap
```

## Déploiement

Le site est déployé par Coolify, sur un serveur personnel derrière Cloudflare : chaque fusion dans `main` déclenche un nouveau build.

```bash
# Build de production, généré dans dist/
npm run build
```

## Variables d'environnement

Copier `.env.example` en `.env.local` et remplir. `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` activent les avis ; sans elles, la section se masque. Les variables Brevo et Upstash servent au formulaire de contact (`api/contact.ts`).

## Licence

MIT — voir `LICENSE`.
