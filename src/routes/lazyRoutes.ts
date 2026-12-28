import { lazy } from 'react'

/** Pages chargées à la demande. `preload()` les précharge au survol de leur lien. */

const importBio = () => import('@/pages/BioPage')
const importCV = () => import('@/pages/CVPage')
const importLegal = () => import('@/pages/MentionsLegales')
const importProjet = () => import('@/pages/ProjetPage')

export const BioPage = lazy(importBio)
export const CVPage = lazy(importCV)
export const MentionsLegales = lazy(importLegal)
export const ProjetPage = lazy(importProjet)

export const ROUTE_PRELOADERS: Record<string, () => Promise<unknown>> = {
  '/bio': importBio,
  '/cv': importCV,
  '/legal-notice': importLegal,
  '/projets': importProjet,
}

export function preloadRoute(path: string) {
  ROUTE_PRELOADERS[path]?.()
}
