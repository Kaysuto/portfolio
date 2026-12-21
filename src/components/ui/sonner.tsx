import { CSSProperties } from "react"
import { Toaster as Sonner, ToasterProps } from "sonner"
import { useTheme } from "@/hooks/use-theme"

/**
 * Toaster habillé aux couleurs du site : reprend les tokens `--popover`,
 * `--accent` et `--destructive` plutôt que le thème par défaut de sonner.
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme } = useTheme()

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      toastOptions={{ className: "!rounded-none !border-2 !font-bold" }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--foreground)",
          "--success-bg": "var(--popover)",
          "--success-text": "var(--success)",
          "--success-border": "var(--success)",
          "--error-bg": "var(--popover)",
          "--error-text": "var(--destructive)",
          "--error-border": "var(--destructive)",
        } as CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
