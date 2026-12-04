import { Game } from '../data/games'
import GameCard from './GameCard'

interface Props {
  games: Game[]
  onOpen: (game: Game) => void
}

const GameGrid = ({ games, onOpen }: Props) => {
  if (games.length === 0)
    return <p className="empty">No games match these filters. Try another genre, platform or search.</p>
  return (
    <div className="grid">
      {games.map((game) => (
        <GameCard key={game.id} game={game} onOpen={onOpen} />
      ))}
    </div>
  )
}

export default GameGrid
