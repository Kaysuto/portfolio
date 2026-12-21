import { Suspense, lazy } from 'react'
import { Skeleton } from '@/components/ui/skeleton'

const AboutSection = lazy(() => import('./AboutSection').then(module => ({ default: module.AboutSection })))
const StackSection = lazy(() => import('./StackSection').then(module => ({ default: module.StackSection })))
const ProjectsSection = lazy(() => import('./ProjectsSection').then(module => ({ default: module.ProjectsSection })))
const LoisirsSection = lazy(() => import('./LoisirsSection').then(module => ({ default: module.LoisirsSection })))
const ContactSection = lazy(() => import('./ContactSection').then(module => ({ default: module.ContactSection })))

/** Attente commune aux sections de l'accueil : le titre, puis la place du contenu. */
export function SectionSkeleton() {
  return (
    <div className="planche py-14 md:py-20">
      <Skeleton className="h-12 w-72 md:h-16" />
      <Skeleton className="mt-12 h-[32rem] w-full" />
    </div>
  )
}

export { AboutSection, StackSection, ProjectsSection, LoisirsSection, ContactSection, Suspense }
