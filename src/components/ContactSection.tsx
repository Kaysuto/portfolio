import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "sonner"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Bulle } from "@/components/ui/Bulle"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Chargeur } from "@/components/ui/chargeur"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { DiscordModal } from "@/components/ui/DiscordModal"
import { GitHubFooterModal } from "@/components/ui/SocialModals"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema"
import { useLangue } from "@/lib/langue"

const EMAIL = "contact@kaysuto.fr"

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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex min-h-[26rem] flex-col items-center justify-center gap-3 text-center"
        >
          <img src="/stickers/kimiya-pouce.png" alt="" width={320} height={320} className="w-44" />
          <p className="font-display text-2xl">
            {t("Message bien reçu, merci !", "Message received, thank you!")}
          </p>
          <p className="max-w-xs text-muted-foreground">
            {t("Je te réponds en général sous 48\u00a0h.", "I usually reply within 48 hours.")}
          </p>
          <Button variant="outline" onClick={() => setEstEnvoye(false)} className="mt-3">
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
            <form onSubmit={form.handleSubmit(surSoumission)} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("Nom", "Name")}</FormLabel>
                      <FormControl>
                        <Input autoComplete="name" placeholder={t("Ton nom", "Your name")} {...field} />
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
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" autoComplete="email" placeholder={t("ton@email.com", "you@email.com")} {...field} />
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
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t("Ton projet, ta question…", "Your project, your question…")} rows={6} {...field} />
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
                className="disabled:opacity-100"
              >
                {estEnEnvoi && <Chargeur />}
                {estEnEnvoi ? t("Envoi en cours", "Sending") : t("Envoyer le message", "Send message")}
              </Button>
            </form>
          </Form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/**
 * La dernière case : au début c'est Kimiya qui parle, ici la bulle est vide et
 * c'est au visiteur de la remplir. Les deux autres façons d'écrire sont à côté,
 * sans onglet à ouvrir.
 */
export function ContactSection() {
  const [modale, setModale] = useState<"discord" | "github" | null>(null)
  const [copie, setCopie] = useState(false)
  const { t } = useLangue()

  const gererCopieEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    } catch {
      toast.error(t("Erreur lors de la copie", "Couldn't copy the email"))
    }
  }

  return (
    <section id="contact" className="planche py-14 md:py-20">
      <SectionHeading
        title={t("À toi la parole", "Your turn to talk")}
        lead={t(
          "Un projet, une question, ou juste un bonjour\u00a0: écris-moi, par le formulaire ou là où tu préfères.",
          "A project, a question or just a hello: write to me, with the form or wherever you prefer."
        )}
      />

      <div className="grid gap-x-16 gap-y-16 lg:grid-cols-[1fr_20rem]">
        <Bulle queue="bas-droite" className="p-6 pb-8 sm:p-10">
          <ContactForm />
        </Bulle>

        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <img src="/personnage/kimiya-avatar.webp" alt="" width={512} height={512} loading="lazy" className="size-20 shrink-0 border-[2.5px] border-foreground bg-secondary object-cover" />
            <p className="text-lg/snug">
              {t("Je réponds en général sous 48\u00a0h.", "I usually reply within 48 hours.")}
            </p>
          </div>

          <div>
            <h3 className="text-xl">{t("Par e-mail", "By email")}</h3>
            <a href={`mailto:${EMAIL}`} className="lien mt-1 inline-block text-lg font-medium">
              {EMAIL}
            </a>
            <div className="mt-4">
              <Button variant="outline" onClick={gererCopieEmail} aria-live="polite">
                {copie ? t("Adresse copiée", "Address copied") : t("Copier l'adresse", "Copy address")}
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-xl">{t("Sur Discord", "On Discord")}</h3>
            <p className="mt-1 text-pretty text-muted-foreground">
              {t(
                "Pour une question rapide ou un échange en direct, rejoins mon serveur et écris-moi là-bas.",
                "For a quick question or a live chat, join my server and message me there."
              )}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <Button variant="outline" onClick={() => setModale("discord")}>
                <img src="/icons/discord-serveur.webp" alt="" width={128} height={128} loading="lazy" className="size-6 object-cover" />
                {t("Rejoindre Kimi", "Join Kimi")}
              </Button>
            </div>
          </div>

          <p>
            {t("Mon code est aussi en public sur ", "My code is also public on ")}
            <button type="button" onClick={() => setModale("github")} className="lien font-bold">
              GitHub
            </button>
            .
          </p>
        </div>
      </div>

      <DiscordModal isOpen={modale === "discord"} onClose={() => setModale(null)} />
      <GitHubFooterModal isOpen={modale === "github"} onClose={() => setModale(null)} />
    </section>
  )
}
