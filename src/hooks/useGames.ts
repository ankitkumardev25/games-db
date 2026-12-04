import { useMemo } from 'react'
import { GAMES, Game, Genre, Platform } from '../data/games'

export type SortOrder = 'relevance' | 'name' | '-released' | '-metacritic'

export interface GameQuery {
  genre: Genre | null
  platform: Platform | null
  sortOrder: SortOrder
  searchText: string
}

const compare: Record<Exclude<SortOrder, 'relevance'>, (a: Game, b: Game) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  '-released': (a, b) => b.released - a.released,
  '-metacritic': (a, b) => (b.metacritic ?? -1) - (a.metacritic ?? -1),
}

const useGames = (query: GameQuery): Game[] =>
  useMemo(() => {
    const text = query.searchText.trim().toLowerCase()
    const games = GAMES.filter(
      (g) =>
        (!query.genre || g.genres.includes(query.genre)) &&
        (!query.platform || g.platforms.includes(query.platform)) &&
        (!text ||
          g.name.toLowerCase().includes(text) ||
          g.developer.toLowerCase().includes(text)),
    )
    return query.sortOrder === 'relevance' ? games : [...games].sort(compare[query.sortOrder])
  }, [query])

export default useGames
