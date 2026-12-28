export type Piste = {
  id: string
  titre: string
  /** Facultatif : sans lui, le quai n'affiche que le titre plutôt qu'un tiret. */
  artiste?: string
  /** Fichier servi depuis `public/`, chemin absolu : « /audio/ma-piste.mp3 ». */
  src: string
  /** Image carrée dans `public/pochettes/`, affichée en 48 px. Sans elle, le monogramme du titre. */
  pochette?: string
  /**
   * Fichier LRC dans `public/lyrics/`, avec un repère par mot et un dernier qui ferme le vers :
   *   [00:12.30] <00:12.30>Première <00:12.74>phrase<00:13.10>
   * Une ligne sans texte marque un silence.
   */
  paroles?: string
}

/**
 * Titres du lecteur. Tout est servi en local (audio, pochettes, paroles) : aucune requête vers un tiers.
 *
 * Paroles : LRCLIB, sauf NEFFEX (texte officiel, recalé) et « iDK » (transcription automatique, à
 * corriger à l'oreille). Celles de « Hit the Jackpot! » sont décalées de 2,81 s pour coller à ce MP3.
 *
 * Droits : NEFFEX est « Copyright Free » avec crédit ; les autres titres sont des œuvres commerciales.
 */
export const PLAYLIST: Piste[] = [
  {
    id: "neffex-i-will-find-a-way",
    titre: "I Will Find a Way",
    artiste: "NEFFEX",
    src: "/audio/neffex-i-will-find-a-way.mp3",
    pochette: "/pochettes/neffex-i-will-find-a-way.webp",
    paroles: "/lyrics/neffex-i-will-find-a-way.lrc",
  },
  {
    id: "neffex-never-coming-back",
    titre: "Never Coming Back",
    artiste: "NEFFEX",
    src: "/audio/neffex-never-coming-back.mp3",
    pochette: "/pochettes/neffex-never-coming-back.webp",
    paroles: "/lyrics/neffex-never-coming-back.lrc",
  },
  {
    id: "gameboyjones-hit-the-jackpot",
    titre: "Hit the Jackpot!",
    artiste: "Gameboy Jones",
    src: "/audio/gameboyjones-hit-the-jackpot.mp3",
    pochette: "/pochettes/gameboyjones-hit-the-jackpot.webp",
    paroles: "/lyrics/gameboyjones-hit-the-jackpot.lrc",
  },
  {
    id: "silent-destined",
    titre: "Destined",
    artiste: "S!LENT",
    src: "/audio/silent-destined.mp3",
    pochette: "/pochettes/silent-destined.webp",
  },
  {
    id: "aria-byte-suicidal-love",
    titre: "Suicidal Love",
    artiste: "Aria Byte",
    src: "/audio/aria-byte-suicidal-love.mp3",
    pochette: "/pochettes/aria-byte-suicidal-love.webp",
    paroles: "/lyrics/aria-byte-suicidal-love.lrc",
  },
  {
    id: "aria-byte-idk",
    titre: "iDK",
    artiste: "Aria Byte",
    src: "/audio/aria-byte-idk.mp3",
    pochette: "/pochettes/aria-byte-idk.webp",
    paroles: "/lyrics/aria-byte-idk.lrc",
  },
  {
    id: "auritni-love-me-reckless",
    titre: "love me reckless (Slowed)",
    artiste: "auritni",
    src: "/audio/auritni-love-me-reckless-slowed.mp3",
    pochette: "/pochettes/auritni-love-me-reckless.webp",
  },
  {
    id: "drained",
    titre: "Drained",
    artiste: "auritni",
    src: "/audio/drained.mp3",
    pochette: "/pochettes/drained.webp",
  },
]
