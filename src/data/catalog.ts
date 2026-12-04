export type Platform = 'PC' | 'PlayStation' | 'Xbox' | 'Nintendo' | 'Mobile'

export type Genre =
  | 'Action'
  | 'Adventure'
  | 'RPG'
  | 'Shooter'
  | 'Strategy'
  | 'Puzzle'
  | 'Platformer'
  | 'Racing'
  | 'Sports'
  | 'Fighting'
  | 'Simulation'
  | 'Indie'

export interface CatalogEntry {
  /** Steam app ID; artwork, description and PC price come from this Steam page. */
  steamAppId: number
  name: string
  /** Year the game first came out. */
  released: number
  genres: Genre[]
  /** Platforms the game can be bought and played on today. */
  platforms: Platform[]
  /** Set when the game can't be bought on Steam; this store is shown instead. */
  pcStore?: { name: string; url: string }
}

export const PLATFORMS: Platform[] = ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile']

const ALL: Platform[] = ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile']
const CONSOLES_AND_PC: Platform[] = ['PC', 'PlayStation', 'Xbox', 'Nintendo']
const PC_PS_XBOX: Platform[] = ['PC', 'PlayStation', 'Xbox']

export const CATALOG: CatalogEntry[] = [
  { steamAppId: 1245620, name: 'Elden Ring', released: 2022, genres: ['RPG', 'Action'], platforms: PC_PS_XBOX },
  { steamAppId: 1086940, name: "Baldur's Gate 3", released: 2023, genres: ['RPG', 'Strategy'], platforms: PC_PS_XBOX },
  { steamAppId: 292030, name: 'The Witcher 3: Wild Hunt', released: 2015, genres: ['RPG', 'Action'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1903340, name: 'Clair Obscur: Expedition 33', released: 2025, genres: ['RPG'], platforms: PC_PS_XBOX },
  { steamAppId: 1174180, name: 'Red Dead Redemption 2', released: 2018, genres: ['Action', 'Adventure'], platforms: PC_PS_XBOX },
  { steamAppId: 3240220, name: 'Grand Theft Auto V', released: 2013, genres: ['Action', 'Adventure'], platforms: PC_PS_XBOX },
  { steamAppId: 1091500, name: 'Cyberpunk 2077', released: 2020, genres: ['RPG', 'Action', 'Shooter'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1593500, name: 'God of War', released: 2018, genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'] },
  { steamAppId: 2215430, name: "Ghost of Tsushima Director's Cut", released: 2020, genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'] },
  { steamAppId: 1817070, name: "Marvel's Spider-Man Remastered", released: 2018, genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'] },
  { steamAppId: 2531310, name: 'The Last of Us Part II Remastered', released: 2020, genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'] },
  { steamAppId: 1659420, name: 'Uncharted: Legacy of Thieves Collection', released: 2016, genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'] },
  { steamAppId: 990080, name: 'Hogwarts Legacy', released: 2023, genres: ['RPG', 'Action', 'Adventure'], platforms: CONSOLES_AND_PC },
  { steamAppId: 2050650, name: 'Resident Evil 4', released: 2023, genres: ['Action', 'Shooter'], platforms: ['PC', 'PlayStation', 'Xbox', 'Mobile'] },
  { steamAppId: 2358720, name: 'Black Myth: Wukong', released: 2024, genres: ['Action', 'RPG'], platforms: PC_PS_XBOX },
  { steamAppId: 814380, name: 'Sekiro: Shadows Die Twice', released: 2019, genres: ['Action', 'Adventure'], platforms: PC_PS_XBOX },
  { steamAppId: 374320, name: 'Dark Souls III', released: 2016, genres: ['RPG', 'Action'], platforms: PC_PS_XBOX },
  { steamAppId: 1627720, name: 'Lies of P', released: 2023, genres: ['RPG', 'Action'], platforms: PC_PS_XBOX },
  { steamAppId: 2246340, name: 'Monster Hunter Wilds', released: 2025, genres: ['Action', 'RPG'], platforms: PC_PS_XBOX },
  { steamAppId: 582010, name: 'Monster Hunter: World', released: 2018, genres: ['Action', 'RPG'], platforms: PC_PS_XBOX },
  { steamAppId: 1687950, name: 'Persona 5 Royal', released: 2019, genres: ['RPG'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1328670, name: 'Mass Effect Legendary Edition', released: 2021, genres: ['RPG', 'Shooter'], platforms: PC_PS_XBOX },
  { steamAppId: 632470, name: 'Disco Elysium: The Final Cut', released: 2019, genres: ['RPG', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1145350, name: 'Hades II', released: 2025, genres: ['Action', 'RPG', 'Indie'], platforms: ['PC', 'Nintendo'] },
  { steamAppId: 1145360, name: 'Hades', released: 2020, genres: ['Action', 'RPG', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1030300, name: 'Hollow Knight: Silksong', released: 2025, genres: ['Platformer', 'Action', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 367520, name: 'Hollow Knight', released: 2017, genres: ['Platformer', 'Action', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 504230, name: 'Celeste', released: 2018, genres: ['Platformer', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 268910, name: 'Cuphead', released: 2017, genres: ['Platformer', 'Action', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 588650, name: 'Dead Cells', released: 2018, genres: ['Action', 'Platformer', 'Indie'], platforms: ALL },
  { steamAppId: 1426210, name: 'It Takes Two', released: 2021, genres: ['Adventure', 'Platformer'], platforms: CONSOLES_AND_PC },
  { steamAppId: 2001120, name: 'Split Fiction', released: 2025, genres: ['Adventure', 'Action'], platforms: CONSOLES_AND_PC },
  { steamAppId: 553850, name: 'Helldivers 2', released: 2024, genres: ['Shooter', 'Action'], platforms: PC_PS_XBOX },
  { steamAppId: 379720, name: 'DOOM', released: 2016, genres: ['Shooter', 'Action'], platforms: CONSOLES_AND_PC },
  { steamAppId: 409710, name: 'BioShock Remastered', released: 2007, genres: ['Shooter', 'Action'], platforms: CONSOLES_AND_PC },
  { steamAppId: 220, name: 'Half-Life 2', released: 2004, genres: ['Shooter', 'Action'], platforms: ['PC'] },
  { steamAppId: 620, name: 'Portal 2', released: 2011, genres: ['Puzzle', 'Shooter'], platforms: ['PC', 'Xbox', 'Nintendo'] },
  { steamAppId: 730, name: 'Counter-Strike 2', released: 2023, genres: ['Shooter'], platforms: ['PC'] },
  { steamAppId: 2357570, name: 'Overwatch', released: 2022, genres: ['Shooter', 'Action'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1172470, name: 'Apex Legends', released: 2019, genres: ['Shooter', 'Action'], platforms: CONSOLES_AND_PC },
  { steamAppId: 2767030, name: 'Marvel Rivals', released: 2024, genres: ['Shooter', 'Action'], platforms: PC_PS_XBOX },
  { steamAppId: 570, name: 'Dota 2', released: 2013, genres: ['Strategy', 'Action'], platforms: ['PC'] },
  { steamAppId: 289070, name: 'Civilization VI', released: 2016, genres: ['Strategy'], platforms: ALL },
  { steamAppId: 268500, name: 'XCOM 2', released: 2016, genres: ['Strategy'], platforms: CONSOLES_AND_PC },
  { steamAppId: 2379780, name: 'Balatro', released: 2024, genres: ['Strategy', 'Indie'], platforms: ALL },
  { steamAppId: 646570, name: 'Slay the Spire', released: 2019, genres: ['Strategy', 'Indie'], platforms: ALL },
  { steamAppId: 1551360, name: 'Forza Horizon 5', released: 2021, genres: ['Racing', 'Sports'], platforms: ['PC', 'Xbox', 'PlayStation'] },
  {
    steamAppId: 252950,
    name: 'Rocket League',
    released: 2015,
    genres: ['Sports', 'Racing'],
    platforms: CONSOLES_AND_PC,
    pcStore: { name: 'Epic Games Store', url: 'https://store.epicgames.com/en-US/p/rocket-league' },
  },
  { steamAppId: 1364780, name: 'Street Fighter 6', released: 2023, genres: ['Fighting'], platforms: CONSOLES_AND_PC },
  { steamAppId: 389730, name: 'Tekken 7', released: 2017, genres: ['Fighting'], platforms: PC_PS_XBOX },
  { steamAppId: 1003590, name: 'Tetris Effect: Connected', released: 2018, genres: ['Puzzle'], platforms: CONSOLES_AND_PC },
  { steamAppId: 653530, name: 'Return of the Obra Dinn', released: 2018, genres: ['Puzzle', 'Adventure', 'Indie'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1927720, name: 'Monument Valley', released: 2014, genres: ['Puzzle', 'Indie'], platforms: ['Mobile', 'PC'] },
  { steamAppId: 413150, name: 'Stardew Valley', released: 2016, genres: ['Simulation', 'RPG', 'Indie'], platforms: ALL },
  { steamAppId: 105600, name: 'Terraria', released: 2011, genres: ['Adventure', 'Action', 'Indie'], platforms: ALL },
  { steamAppId: 255710, name: 'Cities: Skylines', released: 2015, genres: ['Simulation', 'Strategy'], platforms: CONSOLES_AND_PC },
  { steamAppId: 1222670, name: 'The Sims 4', released: 2014, genres: ['Simulation'], platforms: PC_PS_XBOX },
  { steamAppId: 1172620, name: 'Sea of Thieves', released: 2018, genres: ['Adventure', 'Action'], platforms: ['PC', 'Xbox', 'PlayStation'] },
  { steamAppId: 945360, name: 'Among Us', released: 2018, genres: ['Indie'], platforms: ALL },
  { steamAppId: 1794680, name: 'Vampire Survivors', released: 2022, genres: ['Action', 'Indie'], platforms: ALL },
]
