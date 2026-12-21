import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Copy, Check, ArrowUpRight, Mail, MessageSquare, RotateCcw } from "lucide-react"
import { DiscordLogo, GithubLogo } from "@phosphor-icons/react"
import { toast } from "sonner"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Chargeur } from "@/components/ui/chargeur"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DiscordModal } from "@/components/ui/DiscordModal"
import { GitHubFooterModal } from "@/components/ui/SocialModals"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { EASE_OUT, fadeInUp, staggerContainer, VIEWPORT } from "@/lib/animations"
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema"
import { useLangue, type Bilingue } from "@/lib/langue"
import { cn } from "@/lib/utils"

const EMAIL = "contact@kaysuto.fr"

/** Les trois façons de me joindre, chacune dans son onglet. */
const ONGLETS: { id: "formulaire" | "email" | "discord"; nom: Bilingue }[] = [
  { id: "formulaire", nom: { fr: "Formulaire", en: "Form" } },
  { id: "email", nom: { fr: "E-mail", en: "Email" } },
  { id: "discord", nom: { fr: "Discord", en: "Discord" } },
]

function ContactForm() {
  const [estEnEnvoi, setEstEnEnvoi] = useState(false)
  const [estEnvoye, setEstEnvoye] = useState(false)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  })
  const { langue, t } = useLangue()

  // Les messages d'erreur suivent la langue : on revalide les champs déjà en erreur quand elle change.
  useEffect(() => {
    const champs = (["name", "email", "message"] as const).filter((champ) => form.getFieldState(champ).invalid)
    if (champs.length) form.trigger(champs)
  }, [langue, form])

  const surSoumission = async (valeurs: ContactFormValues) => {
    setEstEnEnvoi(true)
    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valeurs),
      })
      const donnees = await reponse.json()
      if (!reponse.ok) {
        toast.error(donnees.error ?? t("Une erreur est survenue.", "Something went wrong."))
      } else {
        toast.success(t("Message envoyé ! Je te réponds bientôt.", "Message sent! I'll get back to you soon."))
        form.reset()
        setEstEnvoye(true)
      }
    } catch {
      toast.error(t("Impossible d'envoyer le message. Vérifie ta connexion.", "Couldn't send the message. Check your connection."))
    } finally {
      setEstEnEnvoi(false)
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {estEnvoye ? (
        <motion.div
          key="envoye"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="flex min-h-[22rem] flex-col items-center justify-center gap-4 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full bg-success/15 text-success">
            <Check className="size-7" aria-hidden="true" />
          </span>
          <p className="text-lg font-semibold tracking-tight text-foreground">
            {t("Message bien reçu, merci !", "Message received, thank you!")}
          </p>
          <p className="max-w-xs text-sm text-muted-foreground">
            {t("Je te réponds en général sous 48 h.", "I usually reply within 48 hours.")}
          </p>
          <Button variant="outline" onClick={() => setEstEnvoye(false)} className="mt-2">
            <RotateCcw />
            {t("Écrire un autre message", "Write another message")}
          </Button>
        </motion.div>
      ) : (
        <motion.div
          key="formulaire"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(surSoumission)} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">{t("Nom", "Name")}</FormLabel>
                      <FormControl>
                        <Input placeholder={t("Ton nom", "Your name")} className="h-11" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder={t("ton@email.com", "you@email.com")} className="h-11" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t("Ton projet, ta question…", "Your project, your question…")} rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Pendant l'envoi, le bouton reste plein : il est occupé, pas indisponible. */}
              <Button
                type="submit"
                disabled={estEnEnvoi}
                aria-busy={estEnEnvoi}
                size="lg"
                className="group h-11 w-full disabled:opacity-100"
              >
                {estEnEnvoi ? (
                  <Chargeur />
                ) : (
                  <Send className="transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                )}
                {estEnEnvoi ? t("Envoi en cours", "Sending") : t("Envoyer le message", "Send message")}
              </Button>
            </form>
          </Form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ContactSection() {
  const [modale, setModale] = useState<"discord" | "github" | null>(null)
  const [copie, setCopie] = useState(false)
  const [onglet, setOnglet] = useState(0)
  const boutons = useRef<(HTMLButtonElement | null)[]>([])
  const { t, l } = useLangue()

  const gererCopieEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    } catch {
      toast.error(t("Erreur lors de la copie", "Couldn't copy the email"))
    }
  }

  // Flèches gauche et droite, Début et Fin : le clavier attendu d'une liste d'onglets.
  const clavier = (evenement: KeyboardEvent) => {
    const cible = { ArrowRight: onglet + 1, ArrowLeft: onglet - 1, Home: 0, End: ONGLETS.length - 1 }[evenement.key]
    if (cible === undefined) return
    evenement.preventDefault()
    const index = (cible + ONGLETS.length) % ONGLETS.length
    setOnglet(index)
    boutons.current[index]?.focus()
  }

  const icones = {
    formulaire: <MessageSquare className="relative size-4" aria-hidden="true" />,
    email: <Mail className="relative size-4" aria-hidden="true" />,
    discord: <DiscordLogo size={16} className="relative" aria-hidden="true" />,
  }

  return (
    <section id="contact" className="py-10 lg:py-14 px-6 lg:px-12 relative overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={staggerContainer}
      >
        <SectionHeading
          className="text-center [&_p]:mx-auto"
          title={t(
            <>Travaillons <span className="text-accent-texte">ensemble.</span></>,
            <>Let&apos;s work <span className="text-accent-texte">together.</span></>
          )}
          lead={t(
            "Un projet, une question, ou juste un bonjour\u00a0: écris-moi, par le formulaire ou là où tu préfères.",
            "A project, a question or just a hello: write to me, with the form or wherever you prefer."
          )}
        />

        <motion.div variants={fadeInUp} className="mx-auto max-w-3xl">
          {/* Une pastille glisse sous l'onglet actif, comme dans la section Loisirs. */}
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label={t("Me contacter", "Contact me")}
              onKeyDown={clavier}
              className="inline-flex rounded-xl border border-border bg-card p-1"
            >
              {ONGLETS.map(({ id, nom }, index) => {
                const actif = index === onglet
                return (
                  <button
                    key={id}
                    ref={(bouton) => {
                      boutons.current[index] = bouton
                    }}
                    type="button"
                    role="tab"
                    id={`contact-onglet-${id}`}
                    aria-selected={actif}
                    aria-controls="contact-panneau"
                    tabIndex={actif ? 0 : -1}
                    onClick={() => setOnglet(index)}
                    className={cn(
                      "relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4",
                      actif ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {actif && (
                      <motion.span
                        layoutId="contact-pastille"
                        transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                        className="absolute inset-0 rounded-lg bg-muted"
                        aria-hidden="true"
                      />
                    )}
                    {icones[id]}
                    <span className="relative">{l(nom)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            id="contact-panneau"
            role="tabpanel"
            aria-labelledby={`contact-onglet-${ONGLETS[onglet].id}`}
            className="mt-6 overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm md:p-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={ONGLETS[onglet].id}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                // Hauteur minimale commune : la carte ne saute pas d'un onglet à l'autre.
                className="flex min-h-[26rem] flex-col"
              >
                {ONGLETS[onglet].id === "formulaire" && (
                  <>
                    <div className="mb-6 flex items-center gap-3 border-b border-border/60 pb-6">
                      <img src="/personnage/kimiya-avatar.webp" alt="" className="size-11 rounded-full bg-muted object-cover ring-1 ring-border" />
                      <div className="min-w-0">
                        <p className="font-semibold tracking-tight text-foreground">Kimiya</p>
                        <p className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span aria-hidden="true" className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-success opacity-60 motion-reduce:animate-none" />
                            <span className="relative inline-flex size-2 rounded-full bg-success" />
                          </span>
                          {t("Répond en général sous 48 h", "Usually replies within 48 hours")}
                        </p>
                      </div>
                    </div>
                    <ContactForm />
                  </>
                )}

                {ONGLETS[onglet].id === "email" && (
                  <div className="m-auto flex flex-col items-center gap-5 text-center">
                    <span className="grid size-12 place-items-center rounded-xl bg-accent/15 text-accent-texte">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <p className="break-all text-2xl font-semibold tracking-tight text-foreground md:text-4xl">{EMAIL}</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button variant="outline" onClick={gererCopieEmail} aria-live="polite">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={copie ? "copie" : "copier"}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center gap-2"
                          >
                            {copie ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
                            {copie ? t("Copiée !", "Copied!") : t("Copier l'adresse", "Copy address")}
                          </motion.span>
                        </AnimatePresence>
                      </Button>
                      <Button asChild>
                        <a href={`mailto:${EMAIL}`}>
                          {t("Ouvrir ma messagerie", "Open my mail app")}
                          <ArrowUpRight />
                        </a>
                      </Button>
                    </div>
                  </div>
                )}

                {ONGLETS[onglet].id === "discord" && (
                  <div className="m-auto w-full max-w-md">
                    <span className="mx-auto mb-5 grid size-12 place-items-center rounded-xl bg-[#5865F2]/15 text-[#5865F2]">
                      <DiscordLogo size={22} aria-hidden="true" />
                    </span>
                    <p className="text-center text-pretty text-muted-foreground">
                      {t(
                        "Pour une question rapide ou un échange en direct, rejoins mon serveur et écris-moi là-bas.",
                        "For a quick question or a live chat, join my server and message me there."
                      )}
                    </p>
                    {/* Présenté comme une invitation Discord : icône du serveur, nom, bouton pour rejoindre. */}
                    <div className="mt-6 rounded-xl border border-border bg-background/60 p-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        {t("Invitation au serveur", "Server invite")}
                      </p>
                      <div className="mt-3 flex items-center gap-4">
                        <img src="/icons/discord-serveur.webp" alt="" width={128} height={128} className="size-12 shrink-0 rounded-2xl bg-muted object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-foreground">Kimi</p>
                          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <DiscordLogo size={14} aria-hidden="true" />
                            discord.gg/4fk7jZvKKw
                          </p>
                        </div>
                        <Button onClick={() => setModale("discord")} className="shrink-0 bg-[#5865F2] text-white hover:bg-[#4752c4]">
                          {t("Rejoindre", "Join")}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {t("Mon code est aussi en public sur ", "My code is also public on ")}
            <button
              type="button"
              onClick={() => setModale("github")}
              className="lien-souligne inline-flex items-center gap-1 text-foreground"
            >
              <GithubLogo size={14} aria-hidden="true" />
              GitHub
            </button>
          </p>
        </motion.div>
      </motion.div>

      <DiscordModal isOpen={modale === "discord"} onClose={() => setModale(null)} />
      <GitHubFooterModal isOpen={modale === "github"} onClose={() => setModale(null)} />
    </section>
  )
}
