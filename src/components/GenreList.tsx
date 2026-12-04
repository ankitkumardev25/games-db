import { GAMES, GENRES, Genre } from '../data/games'

interface Props {
  selectedGenre: Genre | null
  onSelectGenre: (genre: Genre | null) => void
}

const counts = GENRES.reduce<Record<string, number>>((acc, g) => {
  acc[g] = GAMES.filter((game) => game.genres.includes(g)).length
  return acc
}, {})

const GenreList = ({ selectedGenre, onSelectGenre }: Props) => (
  <nav className="genres" aria-label="Genres">
    <h2>Genres</h2>
    <ul>
      <li>
        <button className={selectedGenre === null ? 'active' : ''} onClick={() => onSelectGenre(null)}>
          All games <span className="count">{GAMES.length}</span>
        </button>
      </li>
      {GENRES.map((genre) => (
        <li key={genre}>
          <button
            className={genre === selectedGenre ? 'active' : ''}
            onClick={() => onSelectGenre(genre)}
          >
            {genre} <span className="count">{counts[genre]}</span>
          </button>
        </li>
      ))}
    </ul>
  </nav>
)

export default GenreList
