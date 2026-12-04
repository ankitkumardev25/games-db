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

export interface Game {
  id: number
  name: string
  released: number
  developer: string
  genres: Genre[]
  platforms: Platform[]
  /** Metacritic score; null when not listed. */
  metacritic: number | null
}

export const PLATFORMS: Platform[] = ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile']

export const GENRES: Genre[] = [
  'Action',
  'Adventure',
  'RPG',
  'Shooter',
  'Strategy',
  'Puzzle',
  'Platformer',
  'Racing',
  'Sports',
  'Fighting',
  'Simulation',
  'Indie',
]

// Sample data. Scores are approximate Metacritic scores for each game's main platform.
export const GAMES: Game[] = [
  { id: 1, name: 'The Witcher 3: Wild Hunt', released: 2015, developer: 'CD Projekt Red', genres: ['RPG', 'Action'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 92 },
  { id: 2, name: 'Grand Theft Auto V', released: 2013, developer: 'Rockstar North', genres: ['Action', 'Adventure'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 97 },
  { id: 3, name: 'Red Dead Redemption 2', released: 2018, developer: 'Rockstar Games', genres: ['Action', 'Adventure'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 97 },
  { id: 4, name: 'The Legend of Zelda: Breath of the Wild', released: 2017, developer: 'Nintendo', genres: ['Action', 'Adventure'], platforms: ['Nintendo'], metacritic: 97 },
  { id: 5, name: 'Elden Ring', released: 2022, developer: 'FromSoftware', genres: ['RPG', 'Action'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 96 },
  { id: 6, name: 'Portal 2', released: 2011, developer: 'Valve', genres: ['Puzzle', 'Shooter'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 95 },
  { id: 7, name: 'Half-Life 2', released: 2004, developer: 'Valve', genres: ['Shooter', 'Action'], platforms: ['PC', 'Xbox'], metacritic: 96 },
  { id: 8, name: 'God of War', released: 2018, developer: 'Santa Monica Studio', genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'], metacritic: 94 },
  { id: 9, name: 'Hades', released: 2020, developer: 'Supergiant Games', genres: ['Action', 'RPG', 'Indie'], platforms: ['PC', 'Nintendo', 'PlayStation', 'Xbox'], metacritic: 93 },
  { id: 10, name: 'Celeste', released: 2018, developer: 'Maddy Makes Games', genres: ['Platformer', 'Indie'], platforms: ['PC', 'Nintendo', 'PlayStation', 'Xbox'], metacritic: 92 },
  { id: 11, name: 'Hollow Knight', released: 2017, developer: 'Team Cherry', genres: ['Platformer', 'Action', 'Indie'], platforms: ['PC', 'Nintendo', 'PlayStation', 'Xbox'], metacritic: 87 },
  { id: 12, name: 'Stardew Valley', released: 2016, developer: 'ConcernedApe', genres: ['Simulation', 'RPG', 'Indie'], platforms: ['PC', 'Nintendo', 'PlayStation', 'Xbox', 'Mobile'], metacritic: 89 },
  { id: 13, name: 'Minecraft', released: 2011, developer: 'Mojang Studios', genres: ['Simulation', 'Adventure'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile'], metacritic: 93 },
  { id: 14, name: 'Super Mario Odyssey', released: 2017, developer: 'Nintendo', genres: ['Platformer', 'Adventure'], platforms: ['Nintendo'], metacritic: 97 },
  { id: 15, name: "Baldur's Gate 3", released: 2023, developer: 'Larian Studios', genres: ['RPG', 'Strategy'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 96 },
  { id: 16, name: 'Disco Elysium', released: 2019, developer: 'ZA/UM', genres: ['RPG', 'Indie'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 91 },
  { id: 17, name: 'Mass Effect 2', released: 2010, developer: 'BioWare', genres: ['RPG', 'Shooter'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 94 },
  { id: 18, name: 'BioShock', released: 2007, developer: '2K Boston', genres: ['Shooter', 'Action'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 96 },
  { id: 19, name: 'DOOM', released: 2016, developer: 'id Software', genres: ['Shooter', 'Action'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 85 },
  { id: 20, name: 'Overwatch', released: 2016, developer: 'Blizzard Entertainment', genres: ['Shooter', 'Action'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 91 },
  { id: 21, name: 'Counter-Strike: Global Offensive', released: 2012, developer: 'Valve', genres: ['Shooter'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 83 },
  { id: 22, name: 'Civilization VI', released: 2016, developer: 'Firaxis Games', genres: ['Strategy'], platforms: ['PC', 'Nintendo', 'PlayStation', 'Xbox', 'Mobile'], metacritic: 88 },
  { id: 23, name: 'StarCraft II: Wings of Liberty', released: 2010, developer: 'Blizzard Entertainment', genres: ['Strategy'], platforms: ['PC'], metacritic: 93 },
  { id: 24, name: 'XCOM 2', released: 2016, developer: 'Firaxis Games', genres: ['Strategy'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 88 },
  { id: 25, name: 'Forza Horizon 5', released: 2021, developer: 'Playground Games', genres: ['Racing', 'Sports'], platforms: ['PC', 'Xbox'], metacritic: 92 },
  { id: 26, name: 'Mario Kart 8 Deluxe', released: 2017, developer: 'Nintendo', genres: ['Racing'], platforms: ['Nintendo'], metacritic: 92 },
  { id: 27, name: 'Rocket League', released: 2015, developer: 'Psyonix', genres: ['Sports', 'Racing'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 86 },
  { id: 28, name: 'Tetris Effect', released: 2018, developer: 'Monstars & Resonair', genres: ['Puzzle'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 89 },
  { id: 29, name: 'Return of the Obra Dinn', released: 2018, developer: 'Lucas Pope', genres: ['Puzzle', 'Adventure', 'Indie'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 89 },
  { id: 30, name: 'Terraria', released: 2011, developer: 'Re-Logic', genres: ['Adventure', 'Action', 'Indie'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo', 'Mobile'], metacritic: 83 },
  { id: 31, name: 'Dark Souls III', released: 2016, developer: 'FromSoftware', genres: ['RPG', 'Action'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 89 },
  { id: 32, name: 'Sekiro: Shadows Die Twice', released: 2019, developer: 'FromSoftware', genres: ['Action', 'Adventure'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 90 },
  { id: 33, name: 'The Last of Us Part II', released: 2020, developer: 'Naughty Dog', genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'], metacritic: 93 },
  { id: 34, name: "Uncharted 4: A Thief's End", released: 2016, developer: 'Naughty Dog', genres: ['Action', 'Adventure'], platforms: ['PlayStation', 'PC'], metacritic: 93 },
  { id: 35, name: 'Persona 5 Royal', released: 2020, developer: 'Atlus', genres: ['RPG'], platforms: ['PlayStation', 'PC', 'Xbox', 'Nintendo'], metacritic: 95 },
  { id: 36, name: 'Street Fighter 6', released: 2023, developer: 'Capcom', genres: ['Fighting'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 92 },
  { id: 37, name: 'Super Smash Bros. Ultimate', released: 2018, developer: 'Bandai Namco & Sora Ltd.', genres: ['Fighting'], platforms: ['Nintendo'], metacritic: 93 },
  { id: 38, name: 'Tekken 7', released: 2017, developer: 'Bandai Namco', genres: ['Fighting'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 82 },
  { id: 39, name: "Tony Hawk's Pro Skater 1 + 2", released: 2020, developer: 'Vicarious Visions', genres: ['Sports'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 89 },
  { id: 40, name: 'Cities: Skylines', released: 2015, developer: 'Colossal Order', genres: ['Simulation', 'Strategy'], platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'], metacritic: 85 },
  { id: 41, name: 'The Sims 4', released: 2014, developer: 'Maxis', genres: ['Simulation'], platforms: ['PC', 'PlayStation', 'Xbox'], metacritic: 70 },
  { id: 42, name: 'Among Us', released: 2018, developer: 'Innersloth', genres: ['Indie'], platforms: ['PC', 'Mobile', 'Nintendo', 'PlayStation', 'Xbox'], metacritic: null },
  { id: 43, name: 'Vampire Survivors', released: 2022, developer: 'poncle', genres: ['Action', 'Indie'], platforms: ['PC', 'Mobile', 'Xbox', 'Nintendo', 'PlayStation'], metacritic: 86 },
  { id: 44, name: 'Monument Valley', released: 2014, developer: 'ustwo games', genres: ['Puzzle', 'Indie'], platforms: ['Mobile', 'PC'], metacritic: 89 },
  { id: 45, name: 'Genshin Impact', released: 2020, developer: 'miHoYo', genres: ['RPG', 'Action'], platforms: ['PC', 'PlayStation', 'Mobile'], metacritic: null },
  { id: 46, name: 'Animal Crossing: New Horizons', released: 2020, developer: 'Nintendo', genres: ['Simulation'], platforms: ['Nintendo'], metacritic: 90 },
]
