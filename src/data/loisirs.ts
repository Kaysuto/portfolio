import type { Bilingue } from "@/lib/langue"

export type Loisir = {
  nom: string
  /** Logo de `public/icons/marques`, utilisé si aucune `iconUrl` n'est fournie. */
  slug: string
  iconUrl?: string
  /** Logo noir : blanchi en thème sombre. */
  sombre?: boolean
  /** Icône illustrée (jaquette Steam) : elle remplit toute la pastille au lieu d'y tenir en petit. */
  vignette?: boolean
  url: string
  /** Studio, genre ou rôle, en une ligne. */
  detail: Bilingue
  /** Ce qu'est le jeu, en une ou deux phrases. */
  description: Bilingue
  /** Identifiant YouTube de la bande-annonce, vérifiée lisible depuis la France. */
  trailer?: string
}

export type Parrainage = {
  nom: string
  code: string
  iconUrl: string
  url?: string
  detail: Bilingue
  pourquoi: Bilingue
  avantage: Bilingue
}

const ICONES = "/icons/loisirs"

/** Ce que montre la fiche d'un animé, relevé sur AniList ; le résumé est réécrit en deux langues. */
type InfosAnime = {
  annee: number
  /** Absent tant que la série est en cours de diffusion sans nombre annoncé. */
  episodes?: number
  studio: string
  /** Identifiant YouTube de la bande-annonce. */
  trailer: string
  resume: Bilingue
}

/** Un animé cité : son affiche (AniList, réduite en webp), sa fiche AniList et de quoi remplir sa fiche. */
export type Anime = { nom: string; idAnilist: number; affiche: string } & InfosAnime

const anime = (nom: string, idAnilist: number, fichier: string, infos: InfosAnime): Anime => ({
  nom,
  idAnilist,
  affiche: `/affiches/${fichier}.webp`,
  ...infos,
})

/**
 * Chiffres et titres relevés sur AniList (profil Kaysuto) en décembre 2026,
 * arrondis vers le bas pour ne pas vieillir trop vite. Les titres sont les
 * derniers notés 10/10, du plus récent au plus ancien ; FX Fighter Kurumi-chan
 * est cité dans la partie crypto et n'est donc pas répété ici.
 */
export const ANIMES: {
  texte: Bilingue
  profil: string
  chiffres: { valeur: string; libelle: Bilingue }[]
  titres: Anime[]
} = {
  texte: {
    fr: "Otaku, et je l'assume : l'essentiel de mon temps libre se partage entre les animés et le code. Plus des deux tiers de ce que je regarde, c'est de la fantasy, et la magie revient dans plus d'une série sur deux.",
    en: "I'm an otaku and proud of it: most of my free time is split between anime and code. Over two thirds of what I watch is fantasy, and magic shows up in more than one series out of two.",
  },
  profil: "https://anilist.co/user/Kaysuto/",
  chiffres: [
    { valeur: "460+", libelle: { fr: "animés", en: "anime" } },
    { valeur: "8 400+", libelle: { fr: "épisodes", en: "episodes" } },
    { valeur: "3 300 h", libelle: { fr: "de visionnage", en: "watched" } },
  ],
  titres: [
    anime("Reborn as a Space Mercenary", 186541, "reborn-as-a-space-mercenary", {
      annee: 2026, episodes: 13, studio: "studio A-CAT", trailer: "Z9ofT53sz2U",
      resume: {
        fr: "Sato, employé de bureau et joueur du dimanche, se réveille aux commandes d'un vaisseau tout droit sorti de son jeu de tir spatial préféré. Avec un appareil surarmé et un univers entier à explorer, il compte bien vivre la vie dont il a toujours rêvé.",
        en: "Sato, an office worker and casual gamer, wakes up at the helm of a spaceship straight out of his favorite space shooter. With an overpowered ship and a whole universe to explore, he means to live the life he's always dreamed of.",
      },
    }),
    anime("Dragon Ball Super: Beerus", 206814, "dragon-ball-super-beerus", {
      annee: 2026, studio: "Toei Animation", trailer: "CFgEL7ei8VE",
      resume: {
        fr: "Quelques années après le combat contre Majin Boo, Beerus, le dieu de la destruction, se réveille d'un long sommeil. On lui a parlé d'un Saiyan qui a vaincu Freezer, et le voilà face à Goku : c'est toute la Terre qui est menacée.",
        en: "A few years after the fight against Majin Buu, Beerus, the God of Destruction, wakes from a long sleep. He has heard of a Saiyan who defeated Frieza, and now he's standing in front of Goku: the whole Earth is at stake.",
      },
    }),
    anime("Black Clover Season 2", 195604, "black-clover-2", {
      annee: 2026, studio: "Studio Pierrot", trailer: "4MYo8FfiXMA",
      resume: {
        fr: "Le royaume de Clover sombre dans la tyrannie : Asta et les chevaliers-mages lancent un raid désespéré sur le royaume de Spade pour libérer leurs capitaines. Face à des ennemis d'un tout autre niveau, Asta doit dépasser ses limites pour tenir la promesse faite à Yuno.",
        en: "Tyranny engulfs the Clover Kingdom: Asta and the Magic Knights launch a desperate raid on the Spade Kingdom to rescue their captains. Facing enemies far beyond anything they've fought, Asta has to push past his limits to keep his promise to Yuno.",
      },
    }),
    anime("Scissor Seven", 107912, "scissor-seven", {
      annee: 2018, episodes: 10, studio: "Sharefun Studio", trailer: "t3kDaWEaUjY",
      resume: {
        fr: "Seven, coiffeur maladroit armé de ciseaux, se fait passer pour un tueur à gages en espérant retrouver la mémoire. Il se retrouve mêlé à une lutte de pouvoir entre factions rivales, entre comédie absurde et vrais moments d'émotion.",
        en: "Seven, a clumsy scissor-wielding hairdresser, poses as a hitman in the hope of getting his memory back. He stumbles into a power struggle between rival factions, somewhere between absurd comedy and genuinely moving moments.",
      },
    }),
    anime("KONOSUBA", 21202, "konosuba", {
      annee: 2016, episodes: 10, studio: "Studio DEEN", trailer: "NU87y-38glA",
      resume: {
        fr: "Mort de la façon la plus ridicule qui soit, Kazuma renaît dans un monde de fantasy et choisit d'emmener avec lui la déesse Aqua. Avec une mage obsédée par les explosions et une croisée un peu trop masochiste, il forme le groupe d'aventuriers le plus bancal du royaume.",
        en: "After dying in the most ridiculous way possible, Kazuma is reborn in a fantasy world and chooses to bring the goddess Aqua along. With a mage obsessed with explosions and a far too masochistic crusader, he forms the kingdom's most dysfunctional adventuring party.",
      },
    }),
    anime("Re:ZERO Season 4", 189046, "re-zero-4", {
      annee: 2026, episodes: 19, studio: "WHITE FOX", trailer: "i8EjBP85cCc",
      resume: {
        fr: "Après la bataille de Priestella, gagnée à un prix terrible, Subaru cherche un moyen de sauver Rem et ceux qu'il a perdus. Sa piste : Shaula, une sage qui saurait tout, au sommet de la tour de garde des Pléiades, de l'autre côté des dunes d'Augria.",
        en: "After the battle of Priestella, won at a terrible cost, Subaru looks for a way to save Rem and the others he lost. His lead: Shaula, an all-knowing sage at the top of the Pleiades Watchtower, across the Augria Dunes.",
      },
    }),
    anime("That Time I Got Reincarnated as a Slime Season 4", 182205, "slime-4", {
      annee: 2026, episodes: 24, studio: "8-bit", trailer: "ikxIrDr72iA",
      resume: {
        fr: "Rimuru, devenu seigneur démon, se rapproche de son rêve : une alliance entre humains et monstres. Mais pendant que Tempest prospère, Granville Rozzo et sa petite-fille veulent protéger l'humanité en la dominant, et un nouveau héros s'apprête à s'éveiller.",
        en: "Rimuru, now a Demon Lord, edges closer to his dream of an alliance between humans and monsters. But as Tempest prospers, Granville Rozzo and his granddaughter plan to protect mankind by ruling over it, and a new Hero is about to awaken.",
      },
    }),
    anime("Magic Repo Man", 202250, "magic-repo-man", {
      annee: 2026, episodes: 12, studio: "SynergySP", trailer: "kXqx3rFSkxc",
      resume: {
        fr: "Lent peut prêter d'énormes quantités de magie aux autres. Viré de son groupe une fois ses compagnons devenus des héros grâce à lui, il découvre une face cachée de son don. Avec une fée adorable et un peu retorse, il compte bien se faire rembourser.",
        en: "Lent can lend huge amounts of magic to others. Kicked out of his party once his companions became heroes thanks to him, he discovers a hidden side to his Gift. With an adorable, slightly devious fairy at his side, he means to get paid back.",
      },
    }),
    anime("Overgeared", 212888, "overgeared", {
      annee: 2026, episodes: 12, studio: "J.C.STAFF", trailer: "e1Km0FqUZl0",
      resume: {
        fr: "Grid, malchanceux dans la vie comme dans le jeu en réalité virtuelle Satisfy, tombe sur un objet qui lui donne une classe légendaire : successeur de Pagma, un forgeron capable de créer des armes uniques. De quoi viser la gloire et la fortune, si son nouveau statut ne lui attire pas trop d'ennuis.",
        en: "Grid, unlucky in life and in the VR game Satisfy, finds an item that grants him a legendary class: Pagma's Successor, a blacksmith who can forge unique weapons. Enough to chase fame and fortune, if his new status doesn't stir up too much trouble.",
      },
    }),
    anime("Mushoku Tensei Season 3", 178789, "mushoku-tensei-3", {
      annee: 2026, episodes: 14, studio: "Studio Bind", trailer: "ODxfIvSgWuo",
      resume: {
        fr: "La troisième saison de Mushoku Tensei. Rudeus, réincarné dans un monde de magie avec les souvenirs de sa vie passée, poursuit son histoire : celle d'un homme qui s'est juré de vivre cette seconde vie sans regrets.",
        en: "The third season of Mushoku Tensei. Rudeus, reborn in a world of magic with the memories of his past life, carries on his story: that of a man who swore to live this second life with no regrets.",
      },
    }),
    anime("HELL MODE Season 2", 209983, "hell-mode-2", {
      annee: 2026, episodes: 13, studio: "Yokohama Animation Lab", trailer: "hr_7R76pUC8",
      resume: {
        fr: "La deuxième saison de Hell Mode. Allen, joueur acharné réincarné dans un monde réglé sur la difficulté maximale, continue de gagner en puissance avec ses invocations, un niveau durement gagné après l'autre.",
        en: "The second season of Hell Mode. Allen, a hardcore gamer reborn in a world set to the hardest difficulty, keeps growing stronger with his summons, one hard-earned level at a time.",
      },
    }),
    anime("From Overshadowed to Overpowered", 208044, "overshadowed-to-overpowered", {
      annee: 2026, episodes: 12, studio: "EMT Squared", trailer: "QOeItd-RrVs",
      resume: {
        fr: "Le grand sage Ephtal meurt sans avoir atteint le sommet de la magie, puis renaît 400 ans plus tard avec tous ses souvenirs. Dans un monde où la magie a décliné et où ses anciens sorts passent pour des miracles, il entre dans une prestigieuse académie pour lui rendre son vrai niveau.",
        en: "The great sage Ephtal dies without reaching the peak of magic, then is reborn 400 years later with all his memories. In a world where magic has declined and his old spells pass for miracles, he enrolls in a prestigious academy to restore the true art.",
      },
    }),
    anime("GOBLIN SLAYER II", 129188, "goblin-slayer-2", {
      annee: 2023, episodes: 12, studio: "LIDENFILMS", trailer: "W90MhD6d-u4",
      resume: {
        fr: "Le printemps revient, et les gobelins avec lui. Goblin Slayer enchaîne les quêtes pour les exterminer, jusqu'à ce qu'un jeune magicien colérique lui demande de le former. Avec ses compagnons, il se retrouve à encadrer toute une bande de débutants.",
        en: "Spring is back, and so are the goblins. Goblin Slayer takes on quest after quest to wipe them out, until a hot-headed young wizard asks him for training. With his companions, he ends up mentoring a whole group of rookies.",
      },
    }),
    anime("Blue Exorcist: Shimane Illuminati Saga", 158931, "blue-exorcist-shimane", {
      annee: 2024, episodes: 12, studio: "Studio VOLN", trailer: "iOlSC4du5XU",
      resume: {
        fr: "À l'académie de la Croix-Vraie, des gens ordinaires commencent à voir les démons qui rôdent dans le monde des humains. Pendant que Rin prépare l'examen d'exorciste, son frère Yukio cache des pouvoirs qu'il ne comprend pas, et l'Ordre découvre la première porte artificielle vers la Géhenne.",
        en: "At True Cross Academy, ordinary people start seeing the demons that roam the human world. While Rin prepares for the exorcist exam, his twin Yukio hides powers he doesn't understand, and the Order uncovers the first artificial gate to Gehenna.",
      },
    }),
    anime("I'm the Evil Lord of an Intergalactic Empire!", 183274, "evil-lord-intergalactic-empire", {
      annee: 2025, episodes: 12, studio: "Quad", trailer: "bwOH4WJ_rDk",
      resume: {
        fr: "Trahi après une vie d'honnêteté, Liam renaît dans un immense empire interstellaire avec un seul but : devenir le pire seigneur de la galaxie. Sauf que ses plans « maléfiques » se retournent toujours en paix, en prospérité et en sujets qui l'adorent.",
        en: "Betrayed after a life of honesty, Liam is reborn into a vast interstellar empire with one goal: to be the galaxy's worst evil lord. Except his \"wicked\" plans keep backfiring into peace, prosperity and adoring subjects.",
      },
    }),
    anime("I Was Reincarnated as the 7th Prince Season 2", 178090, "7th-prince-2", {
      annee: 2025, episodes: 12, studio: "Tsumugi Akita Anime Lab", trailer: "_wN2sC9Pq1c",
      resume: {
        fr: "Après sa victoire contre Guisarme, Lloyd, septième prince réincarné et obsédé de magie, se fixe un nouvel objectif : la magie sacrée. Pour l'apprendre, il part avec ses compagnons vers une église, où une surprise les attend.",
        en: "After his victory over Guisarme, Lloyd, the magic-obsessed reincarnated seventh prince, sets his sights on a new goal: holy magic. To learn it, he and his companions head to a church, where a surprise awaits them.",
      },
    }),
  ],
}

export const JEUX: { texte: Bilingue; steam: Loisir; liste: Loisir[] } = {
  texte: {
    fr: "Des mondes ouverts, des sagas que je termine en entier, et quelques jeux qui récompensent la régularité : un monde qu'on construit, un geste qu'on répète jusqu'à la précision.",
    en: "Open worlds, series I play through from start to finish, and a few games that reward consistency: a world you build, a motion you repeat until it's precise.",
  },
  steam: {
    nom: "Steam",
    slug: "steam",
    sombre: true,
    url: "https://steamcommunity.com/id/Kaysuto/",
    detail: { fr: "Mon profil", en: "My profile" },
    description: { fr: "Mon profil Steam.", en: "My Steam profile." },
  },
  liste: [
    {
      nom: "Minecraft",
      slug: "minecraft",
      iconUrl: `${ICONES}/minecraft.png`,
      url: "https://www.minecraft.net/fr-fr",
      trailer: "V8rYMv_s8wg",
      detail: { fr: "Bac à sable · Mojang Studios, 2011", en: "Sandbox · Mojang Studios, 2011" },
      description: {
        fr: "Un monde ouvert fait de blocs, généré à l'infini : on récolte, on construit, on survit aux monstres la nuit, seul ou sur des serveurs multijoueur.",
        en: "An endlessly generated open world made of blocks: you gather, build and survive the monsters at night, alone or on multiplayer servers.",
      },
    },
    {
      nom: "osu!lazer",
      slug: "osu",
      url: "https://osu.ppy.sh",
      detail: { fr: "Jeu de rythme · ppy, open source", en: "Rhythm game · ppy, open source" },
      description: {
        fr: "La nouvelle version open source d'osu! : on clique des cercles, on suit des curseurs et on fait tourner des spinners au rythme de la musique, sur des cartes créées par la communauté.",
        en: "The new open source version of osu!: you click circles, follow sliders and spin spinners to the beat, on maps made by the community.",
      },
    },
    {
      nom: "Arknights: Endfield",
      slug: "endfield",
      iconUrl: `${ICONES}/endfield.png`,
      sombre: true,
      url: "https://endfield.gryphline.com",
      trailer: "oJ00ggFb8A0",
      detail: { fr: "RPG · Gryphline, 2026", en: "RPG · Gryphline, 2026" },
      description: {
        fr: "Un RPG d'action en temps réel dans l'univers d'Arknights, sur la planète Talos-II : on explore, on combat en équipe et on monte des chaînes de production automatisées.",
        en: "A real-time action RPG set in the Arknights universe, on the planet Talos-II: you explore, fight as a team and build automated production lines.",
      },
    },
    {
      nom: "Neverness to Everness",
      slug: "nte",
      iconUrl: `${ICONES}/nte.png`,
      url: "https://nte.perfectworld.com",
      trailer: "vexPVxQvyhE",
      detail: { fr: "RPG en monde ouvert · Hotta Studio, 2026", en: "Open-world RPG · Hotta Studio, 2026" },
      description: {
        fr: "Un RPG en monde ouvert dans une grande ville moderne où surgissent des phénomènes surnaturels, les Anomalies : on enquête, on conduit et on combat en équipe.",
        en: "An open-world RPG in a big modern city where supernatural phenomena, the Anomalies, break out: you investigate, drive and fight as a team.",
      },
    },
    {
      nom: "Hogwarts Legacy",
      slug: "hogwartslegacy",
      iconUrl: `${ICONES}/hogwarts-legacy.png`,
      url: "https://www.hogwartslegacy.com",
      trailer: "6H9ONlVdLhs",
      detail: { fr: "RPG en monde ouvert · Avalanche Software, 2023", en: "Open-world RPG · Avalanche Software, 2023" },
      description: {
        fr: "Un RPG d'action dans le monde de Harry Potter, à la fin du XIXᵉ siècle : élève à Poudlard, on apprend des sorts, on prépare des potions et on explore le château et ses environs.",
        en: "An action RPG in the wizarding world of Harry Potter, in the late 1800s: as a Hogwarts student, you learn spells, brew potions and explore the castle and its surroundings.",
      },
    },
    {
      nom: "Resident Evil",
      slug: "residentevil",
      iconUrl: `${ICONES}/resident-evil.png`,
      vignette: true,
      url: "https://www.residentevil.com/",
      trailer: "-H7w9wKigMw",
      detail: { fr: "Toute la saga · Capcom", en: "The whole series · Capcom" },
      description: {
        fr: "La saga de survival horror de Capcom : des manoirs, des villes et des villages envahis par des armes biologiques, où l'on rationne munitions et soins entre deux énigmes.",
        en: "Capcom's survival horror series: mansions, cities and villages overrun by bioweapons, where you ration ammo and healing between puzzles.",
      },
    },
    {
      nom: "Star Wars Jedi",
      slug: "starwars",
      iconUrl: `${ICONES}/star-wars-jedi.png`,
      vignette: true,
      url: "https://www.ea.com/games/starwars/jedi",
      trailer: "VRaobDJjiec",
      detail: { fr: "Fallen Order et Survivor · Respawn", en: "Fallen Order and Survivor · Respawn" },
      description: {
        fr: "Cal Kestis, padawan rescapé de l'Ordre 66, fuit l'Empire de planète en planète : deux jeux d'action-aventure au sabre laser, entre combats exigeants, parkour et exploration.",
        en: "Cal Kestis, a padawan who survived Order 66, flees the Empire from planet to planet: two lightsaber action-adventure games, with demanding combat, parkour and exploration.",
      },
    },
    {
      nom: "Marvel's Spider-Man",
      slug: "spiderman",
      iconUrl: `${ICONES}/spider-man.png`,
      vignette: true,
      url: "https://www.playstation.com/fr-fr/marvels-spider-man/",
      trailer: "9fVYKsEmuRo",
      detail: { fr: "Toute la série · Insomniac Games", en: "The whole series · Insomniac Games" },
      description: {
        fr: "Peter Parker et Miles Morales dans un New York ouvert qu'on traverse en se balançant de toile en toile, entre combats acrobatiques et super-vilains de l'univers Marvel.",
        en: "Peter Parker and Miles Morales in an open-world New York you cross by swinging from web to web, between acrobatic fights and Marvel supervillains.",
      },
    },
    {
      nom: "Sonic",
      slug: "sonic",
      iconUrl: `${ICONES}/sonic.png`,
      vignette: true,
      url: "https://www.sonicthehedgehog.com/",
      trailer: "hv_zibBXjlg",
      detail: { fr: "Les jeux en 3D · SEGA", en: "The 3D games · SEGA" },
      description: {
        fr: "Le hérisson bleu de SEGA en 3D, de Sonic Adventure à Sonic Frontiers : des niveaux à pleine vitesse, des loopings et des boss, puis un monde ouvert avec Frontiers.",
        en: "SEGA's blue hedgehog in 3D, from Sonic Adventure to Sonic Frontiers: full-speed stages, loops and bosses, then an open world with Frontiers.",
      },
    },
  ],
}

export const CRYPTO: { texte: Bilingue; parrainage: Parrainage; anime: Anime & { texte: Bilingue }; avertissement: Bilingue } = {
  texte: {
    fr: "Ma conviction, c'est Ethereum, que je garde en bonne partie sur Base, la couche 2 de Coinbase, pour des frais bien plus bas. Ce que je garde sur la durée ne reste pas sur une plateforme : il est sur un portefeuille dont je tiens les clés.",
    en: "My conviction is Ethereum, which I keep largely on Base, Coinbase's layer 2, for much lower fees. What I hold for the long run doesn't sit on a platform: it's in a wallet whose keys I own.",
  },
  parrainage: {
    nom: "Tangem",
    code: "Y5C6GW",
    iconUrl: `${ICONES}/tangem.png`,
    url: "https://tangem.com/fr/",
    detail: { fr: "Portefeuille matériel en carte", en: "Card hardware wallet" },
    pourquoi: {
      fr: "Des cartes NFC qui gardent mes clés hors ligne, sans phrase de récupération à recopier, et qui gèrent Ethereum comme Base.",
      en: "NFC cards that keep my keys offline, with no recovery phrase to write down, and that handle both Ethereum and Base.",
    },
    avantage: {
      fr: "10 % de réduction avec mon code, à saisir au paiement.",
      en: "10% off with my code, entered at checkout.",
    },
  },
  anime: {
    ...anime("FX Fighter Kurumi-chan", 206401, "fx-fighter-kurumi-chan", {
      annee: 2026, episodes: 12, studio: "Passione", trailer: "7rxIZ3z0S4s",
      resume: {
        fr: "Kurumi, étudiante, se lance enfin dans le trading forex pour récupérer les 20 millions de yens que sa mère y avait perdus. Entre pertes latentes, stop-loss et cours qui s'emballent, elle et ses amies accros découvrent un monde qui passe du paradis à l'enfer en un instant.",
        en: "Kurumi, a university student, finally starts forex trading to win back the 20 million yen her late mother lost. Between unrealized losses, stop-losses and runaway prices, she and her fellow addicts discover a world that swings from heaven to hell in an instant.",
      },
    }),
    texte: {
      fr: "L'animé que je suis en ce moment sur le sujet : une étudiante se lance dans le trading forex, entre pertes latentes et stop-loss.",
      en: "The anime I'm following right now on the subject: a student gets into forex trading, between unrealized losses and stop-losses.",
    },
  },
  avertissement: {
    fr: "Publicité : c'est un code de parrainage, je reçois une récompense pour chaque portefeuille acheté avec. Rien ici n'est un conseil en investissement : les crypto-actifs sont très volatils et tu peux perdre tout ce que tu y places.",
    en: "Advertising: this is a referral code, and I get a reward for every wallet bought with it. Nothing here is investment advice: crypto-assets are highly volatile and you can lose everything you put in.",
  },
}
