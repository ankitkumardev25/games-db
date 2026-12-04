import { Game } from '../data/games'
import PosterCard from './PosterCard'

interface Props {
  query: string
  games: Game[]
  onOpen: (game: Game) => void
}

const SearchResults = ({ query, games, onOpen }: Props) => (
  <section className="results">
    <p className="results-label">
      {games.length ? `Results for “${query}”` : `No games found for “${query}”. Try a title, studio or genre.`}
    </p>
    <div className="results-grid">
      {games.map((g) => (
        <PosterCard key={g.id} game={g} onOpen={onOpen} />
      ))}
    </div>
  </section>
)

export default SearchResults
