import { Game } from '../data/games'
import CriticScore from './CriticScore'
import GameCover from './GameCover'
import PlatformBadges from './PlatformBadges'

interface Props {
  game: Game
  onOpen: (game: Game) => void
}

const GameCard = ({ game, onOpen }: Props) => (
  <article className="card">
    <button className="card-hit" onClick={() => onOpen(game)} aria-label={`Details for ${game.name}`}>
      <GameCover game={game} />
      <div className="card-body">
        <div className="card-meta">
          <PlatformBadges platforms={game.platforms} />
          <CriticScore score={game.metacritic} />
        </div>
        <h3>{game.name}</h3>
        <p className="card-sub">
          {game.released} · {game.genres.join(', ')}
        </p>
      </div>
    </button>
  </article>
)

export default GameCard
