import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: ReactNode
  /** Chapeau optionnel sous le titre. */
  lead?: ReactNode
  className?: string
}

/** En-tête de section commun à l'accueil : le titre, puis un chapeau optionnel. */
export function SectionHeading({ title, lead, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-14", className)}>
      <h2 className="text-[clamp(2.25rem,5.5vw,4.25rem)]">{title}</h2>
      {lead && <p className="mt-4 max-w-[52ch] text-pretty text-lg/relaxed text-muted-foreground">{lead}</p>}
    </div>
  )
}
