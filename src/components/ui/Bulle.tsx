import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Où pointe la queue : vers celui qui parle. */
const QUEUES = {
  "bas-gauche": "left-10 top-full -mt-[2.5px]",
  "bas-droite": "right-10 top-full -mt-[2.5px] -scale-x-100",
  gauche: "right-full top-14 -mr-[7px] origin-center rotate-90",
} as const

/** Bulle de dialogue. Sa queue est un tracé dont le haut, sans contour, recouvre le trait de la bulle. */
export function Bulle({
  queue,
  classeQueue,
  className,
  children,
}: {
  queue?: keyof typeof QUEUES
  classeQueue?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn("bulle papier", className)}>
      {children}
      {queue && (
        <svg aria-hidden="true" viewBox="0 0 36 32" className={cn("bulle-queue", QUEUES[queue], classeQueue)}>
          <path d="M6 0C8 12 7 22 1 31 14 27 25 16 28 0" />
        </svg>
      )}
    </div>
  )
}
