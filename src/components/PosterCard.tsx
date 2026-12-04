import { Game } from '../data/games'
import PlatformList from './PlatformList'
import PriceTag from './PriceTag'

interface Props {
  game: Game
  onOpen: (game: Game) => void
  rank?: number
}

const PosterCard = ({ game, onOpen, rank }: Props) => (
  <div className={`poster-wrap${rank ? ' ranked' : ''}`}>
    {rank && <span className="rank" aria-hidden>{rank}</span>}
    <button className="poster" onClick={() => onOpen(game)} aria-label={`${game.name}, more info`}>
      <img src={game.poster} alt="" loading="lazy" />
      {game.price && game.price.discount > 0 && <span className="poster-badge">-{game.price.discount}%</span>}
      {game.isFree && <span className="poster-badge poster-badge-free">Free</span>}
      <span className="poster-info">
        <span className="poster-name">{game.name}</span>
        <span className="poster-row">
          <PriceTag price={game.isFree ? 'Free' : game.price} size="sm" />
        </span>
        <PlatformList platforms={game.platforms} />
      </span>
    </button>
  </div>
)

export default PosterCard
