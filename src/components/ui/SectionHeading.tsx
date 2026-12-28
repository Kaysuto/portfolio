import { motion, useReducedMotion } from "framer-motion"
import { fadeInUp, VIEWPORT, EASE_OUT } from "@/lib/animations"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: string
  /** Chapeau optionnel sous le titre. */
  lead?: string
  className?: string
}

/**
 * En-tête de section commun à tout le site : un titre aligné à gauche qui se
 * lève derrière un masque, comme un volet, et un chapeau optionnel. Pas de
 * numérotation : les sections se lisent à leur titre.
 */
export function SectionHeading({ title, lead, className }: SectionHeadingProps) {
  const mouvementReduit = useReducedMotion()

  return (
    <motion.div variants={fadeInUp} className={cn("relative mb-8 md:mb-10", className)}>
      {/* `pb-3 -mb-3` rend au masque la place des jambages (le « j » de « Projets »). */}
      <h2 className="relative overflow-hidden pb-3 -mb-3 text-3xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground md:text-5xl">
        <motion.span
          className="block"
          initial={mouvementReduit ? false : { y: "110%" }}
          whileInView={{ y: "0%" }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.05 }}
        >
          {title}
        </motion.span>
      </h2>

      {lead && (
        <p className="relative mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {lead}
        </p>
      )}
    </motion.div>
  )
}
