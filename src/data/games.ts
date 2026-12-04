import { CATALOG, CatalogEntry, Genre, Platform } from './catalog'
import steam from './steam.json'

export type { Genre, Platform } from './catalog'
export { PLATFORMS } from './catalog'

export interface Price {
  initial: number
  final: number
  discount: number
}

export interface Game {
  id: number
  name: string
  released: number
  genres: Genre[]
  platforms: Platform[]
  description: string
  developer: string
  metacritic: number | null
  isFree: boolean
  /** Steam (US) price, or null when it's free or not sold on Steam. */
  price: Price | null
  poster: string
  hero: string
  logo: string | null
  screenshots: { thumb: string; full: string }[]
  steamUrl: string
  pcStore?: CatalogEntry['pcStore']
}

type SteamGame = (typeof steam.games)[keyof typeof steam.games]
const steamGames = steam.games as Record<string, SteamGame>

export const PRICES_FETCHED_AT = new Date(steam.fetchedAt)

export const GAMES: Game[] = CATALOG.flatMap((entry) => {
  const s = steamGames[entry.steamAppId]
  if (!s) return []
  return [
    {
      id: entry.steamAppId,
      name: entry.name,
      released: entry.released,
      genres: entry.genres,
      platforms: entry.platforms,
      description: s.description,
      developer: s.developers.join(', '),
      metacritic: s.metacritic,
      isFree: s.isFree || entry.pcStore?.name === 'Epic Games Store',
      price: entry.pcStore ? null : s.price,
      poster: s.poster ?? s.header,
      hero: s.hero,
      logo: s.logo,
      screenshots: s.screenshots,
      steamUrl: `https://store.steampowered.com/app/${entry.steamAppId}/`,
      pcStore: entry.pcStore,
    },
  ]
})
