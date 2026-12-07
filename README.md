# 🌟 Portfolio — Kimiya

[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%25-brightgreen?logo=lighthouse&logoColor=white)](https://kaysuto.fr)
[![React](https://img.shields.io/badge/React-19-blue?logo=react&logoColor=white)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-blue?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-teal?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

Portfolio moderne et performant (score Lighthouse 100%) avec thème dark/light, animations fluides et support PWA. 🚀

## 🛠️ Stack

React 19 · TypeScript 6 · Vite 8 · Tailwind CSS 4 · React Router 7 · Framer Motion · shadcn/Radix UI · Sonner · Phosphor Icons

## ⚡ Démarrage

```bash
npm install
npm run dev        # serveur de dev — port 5173
npm run typecheck  # tsc --noEmit
npm run lint       # ESLint
npm run build      # build de production dans dist/
npm run preview    # prévisualiser le build
```

## 📁 Structure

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

## ✨ Fonctionnalités

- 📱 **PWA** — installation et mode offline via `public/sw.js`
- 🎨 **Thème** — dark/light avec persistance cookie + localStorage (OKLch)
- ⚡ **Performance** — code splitting (vendor/ui/icons), lazy loading, CSS critique
- 🔍 **SEO** — JSON-LD structuré, meta OG/Twitter, sitemap, robots.txt
- ♿ **Accessibilité** — ARIA, navigation clavier, contrastes WCAG

## 🚢 Déploiement

Le site est déployé par Coolify, sur un serveur personnel derrière Cloudflare : chaque fusion dans `main` déclenche un nouveau build.

```bash
# Build de production, généré dans dist/
npm run build
```

## 🔐 Variables d'environnement

Copier `.env.example` en `.env.local` et remplir. `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` activent les avis ; sans elles, la section se masque. Les variables Brevo et Upstash servent au formulaire de contact (`api/contact.ts`).

## 📄 Licence

MIT — voir `LICENSE`.

---

<div align="center">
  <p>© 2015-2026 Kimiya · <a href="https://kaysuto.fr">kaysuto.fr</a></p>
</div>
